import {
  DraftingCompass,
  Film,
  FileSpreadsheet,
  Radio,
  Video,
  Youtube,
} from 'lucide-react';
import type { PortfolioItem } from '../types/portfolio';

export function PortfolioArtwork({ item }: { item: PortfolioItem }) {
  const variant = item.visualVariant || item.category;

  if (variant === 'youtube' || variant === 'digital') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-blue-600 via-violet-600 to-emerald-600 p-5 text-white flex flex-col justify-between">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, white 0%, transparent 45%), radial-gradient(circle at 80% 80%, white 0%, transparent 40%)',
          }}
        />
        <div className="relative flex items-center justify-between text-xs font-mono opacity-90">
          <span>abdulkosim ej channel</span>
          <Youtube className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="relative">
          <div className="font-display text-4xl font-bold tracking-tight tabular-nums">
            2,000+
          </div>
          <div className="mt-1 text-xs font-medium text-white/90">
            Organic YouTube Subscribers
          </div>
          <div className="mt-3 flex items-end gap-1.5 h-8" aria-hidden="true">
            {[28, 38, 44, 52, 60, 74, 86, 100].map((h, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t bg-white/80"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'livestream') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-violet-700 via-blue-700 to-slate-900 p-5 text-white flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono">
          <span>LIVE HOSTING</span>
          <Radio className="h-5 w-5 text-emerald-300" aria-hidden="true" />
        </div>
        <div className="relative mx-auto my-auto flex flex-col items-center text-center">
          <div className="h-14 w-14 rounded-2xl border border-white/30 bg-white/10 flex items-center justify-center">
            <Radio className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-lg font-semibold">
            Store Live Commerce
          </p>
          <p className="text-xs text-white/80">
            Hosting · Camera · Audience Q&amp;A
          </p>
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono text-white/75 border-t border-white/15 pt-2">
          <span>9:16 VERTICAL</span>
          <span>SHOP PROMO</span>
        </div>
      </div>
    );
  }

  if (variant === 'drafting') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-slate-950 p-5 text-blue-100 flex flex-col justify-between">
        <svg
          className="absolute inset-0 h-full w-full opacity-25"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="cad-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cad-grid)" />
        </svg>
        <div className="relative flex items-center justify-between text-xs font-mono text-emerald-300">
          <span>CAD 2D / 3D</span>
          <DraftingCompass className="h-5 w-5" aria-hidden="true" />
        </div>
        <svg
          viewBox="0 0 240 120"
          className="relative w-full h-24 my-auto"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="24"
            y="18"
            width="120"
            height="82"
            stroke="#60a5fa"
            strokeWidth="1.5"
          />
          <line x1="84" y1="18" x2="84" y2="100" stroke="#a78bfa" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="24" y1="58" x2="144" y2="58" stroke="#60a5fa" strokeWidth="1.2" />
          <path d="M 164 42 L 194 26 L 222 42 L 192 58 Z" stroke="#34d399" strokeWidth="1.5" />
          <path d="M 164 42 L 164 78 L 192 94 L 192 58" stroke="#34d399" strokeWidth="1.5" />
          <path d="M 222 42 L 222 78 L 192 94" stroke="#34d399" strokeWidth="1.5" />
        </svg>
        <div className="relative flex items-center justify-between text-[11px] font-mono text-blue-200/80 border-t border-blue-400/20 pt-2">
          <span>SOLIDWORKS · AUTOCAD</span>
          <span>FREECAD</span>
        </div>
      </div>
    );
  }

  if (variant === 'video' || variant === 'film') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-emerald-950 p-5 text-white flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono text-violet-300">
          <span>TIMELINE EDIT</span>
          {variant === 'film' ? (
            <Film className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Video className="h-5 w-5" aria-hidden="true" />
          )}
        </div>
        <div className="space-y-2 my-auto" aria-hidden="true">
          <div className="flex gap-1.5">
            <div className="h-5 flex-[2] rounded bg-blue-500/80" />
            <div className="h-5 flex-[1.5] rounded bg-violet-500/80" />
            <div className="h-5 flex-1 rounded bg-blue-400/80" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-3.5 flex-1 rounded bg-emerald-500/75" />
            <div className="h-3.5 flex-[2] rounded bg-emerald-400/60" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-2.5 flex-[3] rounded bg-white/30" />
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono text-white/75 border-t border-white/15 pt-2">
          <span>CAPCUT · CANVA</span>
          <span>MARKER PRO</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-emerald-700 via-blue-700 to-violet-700 p-5 text-white flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs font-mono">
        <span>SPREADSHEET OPS</span>
        <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-3 gap-2 my-auto text-center font-mono text-xs" aria-hidden="true">
        {['VLOOKUP', 'PIVOT', 'MACRO', 'WORD', 'SLIDES', 'SHEETS'].map((lbl) => (
          <div
            key={lbl}
            className="rounded border border-white/25 bg-white/10 py-2"
          >
            {lbl}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-[11px] font-mono text-white/80 border-t border-white/15 pt-2">
        <span>INTERMEDIATE</span>
        <span>25 JP</span>
      </div>
    </div>
  );
}
