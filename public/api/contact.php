<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

// Allow same-origin and local Vite dev requests
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
];
if ($origin !== '' && in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: {$origin}");
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

$name    = trim((string) ($data['name'] ?? ''));
$email   = trim((string) ($data['email'] ?? ''));
$subject = trim((string) ($data['subject'] ?? ''));
$message = trim((string) ($data['message'] ?? ''));

if ($name === '' || mb_strlen($name) > 120) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid name.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 180) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid email address.']);
    exit;
}

if (mb_strlen($message) < 10 || mb_strlen($message) > 5000) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Message must be between 10 and 5000 characters.']);
    exit;
}

$configPath = __DIR__ . '/config.php';
if (!file_exists($configPath)) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail server is not configured.']);
    exit;
}

$config = require $configPath;
$smtpHost = (string) ($config['smtp_host'] ?? 'smtp.gmail.com');
$smtpPort = (int) ($config['smtp_port'] ?? 587);
$smtpUser = (string) ($config['smtp_user'] ?? '');
$smtpPass = str_replace(' ', '', (string) ($config['smtp_pass'] ?? ''));
$toEmail  = (string) ($config['to_email'] ?? $smtpUser);
$toName   = (string) ($config['to_name'] ?? 'Portfolio Owner');

if ($smtpUser === '' || $smtpPass === '' || $toEmail === '') {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'SMTP credentials are missing.']);
    exit;
}

function sanitizeHeader(string $value): string
{
    return str_replace(["\r", "\n"], '', $value);
}

function smtpReadResponse($socket): array
{
    $response = '';
    $code = 0;
    while (($line = fgets($socket, 515)) !== false) {
        $response .= $line;
        if (preg_match('/^(\d{3}) /', $line, $matches)) {
            $code = (int) $matches[1];
            break;
        }
    }
    return [$code, $response];
}

function smtpCommand($socket, string $command, int $expectedCode): void
{
    fwrite($socket, $command . "\r\n");
    [$code, $resp] = smtpReadResponse($socket);
    if ($code !== $expectedCode) {
        throw new RuntimeException("SMTP error (expected {$expectedCode}, got {$code}): {$resp}");
    }
}

function sendViaGmailSmtp(
    string $host,
    int $port,
    string $user,
    string $pass,
    string $toEmail,
    string $toName,
    string $replyEmail,
    string $replyName,
    string $subjectLine,
    string $bodyText
): void {
    $socket = @stream_socket_client(
        "tcp://{$host}:{$port}",
        $errno,
        $errstr,
        15,
        STREAM_CLIENT_CONNECT
    );

    if (!$socket) {
        throw new RuntimeException("Could not connect to SMTP server: {$errstr} ({$errno})");
    }

    stream_set_timeout($socket, 15);

    try {
        [$code, $resp] = smtpReadResponse($socket);
        if ($code !== 220) {
            throw new RuntimeException("SMTP greeting failed: {$resp}");
        }

        $serverName = sanitizeHeader($_SERVER['SERVER_NAME'] ?? 'localhost');
        smtpCommand($socket, "EHLO {$serverName}", 250);
        smtpCommand($socket, 'STARTTLS', 220);

        $cryptoOk = stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
        if ($cryptoOk !== true) {
            throw new RuntimeException('Failed to establish TLS connection with SMTP server.');
        }

        smtpCommand($socket, "EHLO {$serverName}", 250);
        smtpCommand($socket, 'AUTH LOGIN', 334);
        smtpCommand($socket, base64_encode($user), 334);
        smtpCommand($socket, base64_encode($pass), 235);

        smtpCommand($socket, 'MAIL FROM:<' . sanitizeHeader($user) . '>', 250);
        smtpCommand($socket, 'RCPT TO:<' . sanitizeHeader($toEmail) . '>', 250);
        smtpCommand($socket, 'DATA', 354);

        $safeSubject = '=?UTF-8?B?' . base64_encode(sanitizeHeader($subjectLine)) . '?=';
        $safeFromName = sanitizeHeader($replyName);
        $safeReplyEmail = sanitizeHeader($replyEmail);
        $safeToName = sanitizeHeader($toName);

        $headers = [
            "From: {$safeFromName} via Portfolio <{$user}>",
            "To: {$safeToName} <{$toEmail}>",
            "Reply-To: {$safeFromName} <{$safeReplyEmail}>",
            "Subject: {$safeSubject}",
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ];

        $payload = implode("\r\n", $headers)
            . "\r\n\r\n"
            . chunk_split(base64_encode($bodyText))
            . "\r\n.";

        fwrite($socket, $payload . "\r\n");
        [$dataCode, $dataResp] = smtpReadResponse($socket);
        if ($dataCode !== 250) {
            throw new RuntimeException("SMTP DATA failed: {$dataResp}");
        }

        fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}

$finalSubject = $subject !== ''
    ? "[Portfolio] {$subject}"
    : "[Portfolio] New message from {$name}";

$bodyText = "New portfolio contact inquiry\n"
    . "----------------------------------------\n"
    . "Name:    {$name}\n"
    . "Email:   {$email}\n"
    . ($subject !== '' ? "Subject: {$subject}\n" : '')
    . "----------------------------------------\n\n"
    . $message . "\n";

try {
    sendViaGmailSmtp(
        $smtpHost,
        $smtpPort,
        $smtpUser,
        $smtpPass,
        $toEmail,
        $toName,
        $email,
        $name,
        $finalSubject,
        $bodyText
    );
    echo json_encode(['ok' => true, 'message' => 'Message sent successfully.']);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Failed to send email right now. Please try again or email directly.',
    ]);
}
