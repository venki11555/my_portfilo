import type { StackLayerId } from '../data/layers';

interface StackFallbackProps {
  activeLayer: StackLayerId | null;
  onSelectLayer: (id: StackLayerId) => void;
  phase?: 'request' | 'response';
}

const SLABS: Array<{ id: StackLayerId; label: string; sub: string; y: number }> = [
  { id: 'interface', label: '01 INTERFACE', sub: 'Browser · Phone', y: 40 },
  { id: 'api', label: '02 API', sub: 'Routing Nodes', y: 120 },
  { id: 'data', label: '03 DATA', sub: 'Table Blocks', y: 200 },
  { id: 'deploy', label: '04 DEPLOY', sub: 'Server Rack', y: 280 },
];

export function StackFallback({ activeLayer, onSelectLayer, phase = 'request' }: StackFallbackProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center p-4"
      aria-label="Interactive stack diagram"
    >
      <svg
        viewBox="0 0 420 400"
        className="w-full max-w-[440px] select-none"
        role="img"
        aria-label="Exploded architectural diagram of Interface, API, Data, and Deploy layers"
      >
        {/* Spine line for request/response */}
        <line
          x1="210"
          y1="30"
          x2="210"
          y2="345"
          stroke={phase === 'response' ? '#FFFFFF' : '#FD6F3B'}
          strokeWidth="2.5"
          strokeDasharray="6 6"
          opacity="0.85"
        />

        {SLABS.map((slab) => {
          const isActive = activeLayer === slab.id;
          const fill = isActive ? '#FD6F3B' : '#FFFFFF';
          const textFill = isActive ? '#FFFFFF' : '#191919';
          const sideFill = isActive ? '#C74E22' : '#D4D4DC';

          return (
            <g
              key={slab.id}
              transform={`translate(0, ${isActive ? slab.y - 6 : slab.y})`}
              className="cursor-pointer transition-transform duration-300"
              onClick={() => onSelectLayer(slab.id)}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${slab.label} layer`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectLayer(slab.id);
                }
              }}
            >
              <polygon
                points="65,36 210,76 355,36 355,54 210,94 65,54"
                fill={sideFill}
                stroke="#191919"
                strokeWidth="2"
              />
              <polygon
                points="210,0 355,36 210,76 65,36"
                fill={fill}
                stroke="#191919"
                strokeWidth="2"
              />
              <text
                x="210"
                y="34"
                textAnchor="middle"
                fill={textFill}
                fontSize="13"
                fontWeight="700"
                fontFamily="Bricolage Grotesque, system-ui, sans-serif"
                letterSpacing="0.06em"
              >
                {slab.label}
              </text>
              <text
                x="210"
                y="50"
                textAnchor="middle"
                fill={textFill}
                fontSize="10"
                opacity="0.78"
                fontFamily="Instrument Sans, system-ui, sans-serif"
              >
                {slab.sub}
              </text>
            </g>
          );
        })}

        {/* Request / Response pulse dot */}
        <circle
          cx="210"
          cy={phase === 'response' ? 76 : 316}
          r="7"
          fill={phase === 'response' ? '#FFFFFF' : '#FD6F3B'}
          stroke="#191919"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
