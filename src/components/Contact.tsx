import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, CheckCircle2, Copy, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSubmitted(false);
    setIsSubmitting(true);

    const endpoint =
      import.meta.env.VITE_CONTACT_API_URL || '/api/contact.php';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !result?.ok) {
        throw new Error(
          result?.error || 'Could not send message via server. Please email directly.'
        );
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not send message right now. Please email directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-900/10 py-20 dark:border-white/[0.06] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Editorial Contact Info (like reference) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              <span className="text-indigo-500 dark:text-cyan-400">06</span> / Get In Touch
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              CONTACT
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Available for full-stack software engineering roles, product development, and end-to-end web application builds.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-white">
                  Location
                </div>
                <div className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {profile.shortLocation}, India
                </div>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-white">
                  E-mail
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm text-slate-600 underline-offset-4 hover:underline dark:text-slate-400 dark:hover:text-white"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.email, 'email')}
                    aria-label="Copy email address"
                    className="text-slate-400 transition hover:text-slate-900 dark:hover:text-white"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-white">
                  Phone
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="text-sm text-slate-600 underline-offset-4 hover:underline dark:text-slate-400 dark:hover:text-white"
                  >
                    {profile.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="text-slate-400 transition hover:text-slate-900 dark:hover:text-white"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                {profile.socials
                  .filter((s) => s.type !== 'email')
                  .map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-slate-900/15 px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700 transition hover:border-slate-950 hover:text-slate-950 dark:border-white/15 dark:text-slate-300 dark:hover:border-white dark:hover:text-white"
                    >
                      {social.type === 'github' ? (
                        <Github className="h-3.5 w-3.5" />
                      ) : (
                        <Linkedin className="h-3.5 w-3.5" />
                      )}
                      <span>{social.label}</span>
                    </a>
                  ))}
              </div>
            </div>
          </motion.div>

          {/* Right Matte Contact Form Card with Underline Inputs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="glass-card p-8 sm:p-10 lg:col-span-7"
          >
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-slate-950 dark:text-white">
              CONTACT FORM
            </h3>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name *"
                  className="w-full border-0 border-b border-slate-900/20 bg-transparent px-0 py-3 text-sm text-slate-950 placeholder:text-slate-400 focus:border-slate-950 focus:outline-none dark:border-white/15 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-white"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Your email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your e-mail *"
                  className="w-full border-0 border-b border-slate-900/20 bg-transparent px-0 py-3 text-sm text-slate-950 placeholder:text-slate-400 focus:border-slate-950 focus:outline-none dark:border-white/15 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-white"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-subject" className="sr-only">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject"
                  className="w-full border-0 border-b border-slate-900/20 bg-transparent px-0 py-3 text-sm text-slate-950 placeholder:text-slate-400 focus:border-slate-950 focus:outline-none dark:border-white/15 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-white"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message *"
                  className="w-full resize-y border-0 border-b border-slate-900/20 bg-transparent px-0 py-3 text-sm text-slate-950 placeholder:text-slate-400 focus:border-slate-950 focus:outline-none dark:border-white/15 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-white"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full border border-slate-950 bg-slate-950 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-transparent hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/25 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white dark:hover:text-[#08080A]"
                >
                  {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                </button>
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="space-y-2 border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300"
                >
                  <p>{submitError}</p>
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(
                      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
                    )}&body=${encodeURIComponent(
                      `Hi Venkatesh,\n\n${message.trim()}\n\nBest regards,\n${name.trim()} (${email.trim()})`
                    )}`}
                    className="inline-block font-mono text-xs font-semibold uppercase tracking-wider underline"
                  >
                    Open in Email App ({profile.email}) →
                  </a>
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Message sent! Thank you for reaching out — I&apos;ll get back to you soon.
                  </span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
