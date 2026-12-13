import { ProjectItem } from '../data/projects';

interface ProjectThumbnailProps {
  project: ProjectItem;
  className?: string;
}

const accentGradients: Record<ProjectItem['accent'], string> = {
  indigo: 'from-indigo-600/30 via-slate-900 to-cyan-500/20',
  cyan: 'from-cyan-500/25 via-slate-900 to-indigo-600/25',
  violet: 'from-violet-600/30 via-slate-900 to-indigo-500/20',
  emerald: 'from-emerald-500/25 via-slate-900 to-cyan-500/20',
  amber: 'from-amber-500/25 via-slate-900 to-rose-500/20',
  rose: 'from-rose-500/25 via-slate-900 to-indigo-600/25',
};

export function ProjectThumbnail({ project, className = '' }: ProjectThumbnailProps) {
  if (project.imageUrl) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={project.imageUrl}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-gradient-to-br ${accentGradients[project.accent]} p-4 ${className}`}
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:20px_20px]" />

      {/* Mock Browser / App Window */}
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0D101A]/90 shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-400">
            {project.liveUrl ? project.liveUrl.replace('https://', '') : project.subtitle}
          </span>
          <span className="h-2 w-6 rounded-full bg-white/10" />
        </div>

        {/* Mock UI Body by type */}
        <div className="flex flex-1 flex-col justify-between p-3.5">
          {project.mockType === 'erp' && (
            <div className="grid h-full grid-cols-4 gap-2.5">
              <div className="col-span-1 space-y-2 rounded-lg bg-white/5 p-2">
                <div className="h-2 w-3/4 rounded bg-indigo-400/50" />
                <div className="h-1.5 w-full rounded bg-white/10" />
                <div className="h-1.5 w-5/6 rounded bg-white/10" />
                <div className="h-1.5 w-2/3 rounded bg-white/10" />
              </div>
              <div className="col-span-3 flex flex-col gap-2">
                <div className="grid grid-cols-3 gap-2">
                  <div className="h-10 rounded-lg bg-indigo-500/20 ring-1 ring-indigo-400/20" />
                  <div className="h-10 rounded-lg bg-cyan-500/20 ring-1 ring-cyan-400/20" />
                  <div className="h-10 rounded-lg bg-white/5 ring-1 ring-white/10" />
                </div>
                <div className="flex-1 rounded-lg bg-white/5 p-2">
                  <div className="flex h-full items-end gap-1.5">
                    <div className="h-1/2 flex-1 rounded-t bg-indigo-500/40" />
                    <div className="h-3/4 flex-1 rounded-t bg-cyan-400/50" />
                    <div className="h-2/3 flex-1 rounded-t bg-indigo-500/40" />
                    <div className="h-full flex-1 rounded-t bg-cyan-400/60" />
                    <div className="h-3/5 flex-1 rounded-t bg-indigo-500/40" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {project.mockType === 'analytics' && (
            <div className="grid h-full grid-cols-2 gap-2.5">
              <div className="relative overflow-hidden rounded-lg border border-cyan-400/20 bg-cyan-950/30 p-2">
                <div className="h-full w-full rounded bg-[radial-gradient(circle_at_35%_45%,rgba(6,182,212,0.45),transparent_45%),radial-gradient(circle_at_70%_65%,rgba(99,102,241,0.45),transparent_40%)]" />
                <span className="absolute left-5 top-6 h-2.5 w-2.5 rounded-full bg-cyan-400 ring-4 ring-cyan-400/20" />
                <span className="absolute bottom-5 right-6 h-2.5 w-2.5 rounded-full bg-indigo-400 ring-4 ring-indigo-400/20" />
              </div>
              <div className="flex flex-col justify-between gap-2">
                <div className="h-1/2 rounded-lg bg-white/5 p-2">
                  <svg viewBox="0 0 100 32" className="h-full w-full">
                    <polyline
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth="2.5"
                      points="2,26 20,18 38,22 56,9 74,14 96,4"
                    />
                  </svg>
                </div>
                <div className="flex-1 space-y-1.5 rounded-lg bg-white/5 p-2">
                  <div className="h-1.5 w-3/4 rounded bg-white/15" />
                  <div className="h-1.5 w-1/2 rounded bg-cyan-400/40" />
                </div>
              </div>
            </div>
          )}

          {project.mockType === 'matrimony' && (
            <div className="grid h-full grid-cols-3 gap-2">
              {[0, 1, 2].map((card) => (
                <div
                  key={card}
                  className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-2"
                >
                  <div className="mx-auto mt-1 h-8 w-8 rounded-full bg-gradient-to-tr from-rose-400/60 to-indigo-400/60" />
                  <div className="space-y-1">
                    <div className="mx-auto h-1.5 w-4/5 rounded bg-white/20" />
                    <div className="mx-auto h-1 w-3/5 rounded bg-white/10" />
                  </div>
                  <div className="h-4 rounded bg-rose-500/25" />
                </div>
              ))}
            </div>
          )}

          {project.mockType === 'hr' && (
            <div className="flex h-full items-center gap-3">
              <div className="flex h-full w-1/2 flex-col justify-between rounded-lg border border-emerald-400/20 bg-white/5 p-2.5">
                <div className="h-2 w-1/2 rounded bg-emerald-400/50" />
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded bg-white/15" />
                  <div className="h-1.5 w-5/6 rounded bg-white/15" />
                  <div className="h-1.5 w-2/3 rounded bg-white/15" />
                </div>
                <div className="h-4 w-2/3 rounded bg-emerald-500/30" />
              </div>
              <div className="flex h-full w-1/2 flex-col justify-center gap-2">
                <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-[10px] text-emerald-300">
                  PDF Generated
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-[10px] text-cyan-300">
                  Email Dispatched
                </div>
              </div>
            </div>
          )}

          {(project.mockType === 'care' ||
            project.mockType === '3d' ||
            project.mockType === 'realestate' ||
            project.mockType === 'media' ||
            project.mockType === 'ml') && (
            <div className="flex h-full flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-24 rounded bg-indigo-400/50" />
                <div className="h-4 w-14 rounded-full bg-cyan-400/25" />
              </div>
              <div className="grid flex-1 grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/5 p-2">
                  <div className="h-full w-full rounded bg-gradient-to-br from-indigo-500/25 to-cyan-500/20" />
                </div>
                <div className="flex flex-col justify-center gap-1.5 rounded-lg bg-white/5 p-2">
                  <div className="h-1.5 w-4/5 rounded bg-white/20" />
                  <div className="h-1.5 w-3/5 rounded bg-white/15" />
                  <div className="h-1.5 w-2/3 rounded bg-cyan-400/35" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
