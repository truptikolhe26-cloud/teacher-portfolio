import { useState } from 'react';
import { Layers, ChevronDown, ChevronUp } from 'lucide-react';
import { DESIGN_OPTIONS } from '../../data/defaultData';
import type { DesignId } from '../../types/portfolio';

interface DesignSwitcherProps {
  activeDesign: DesignId;
  onSelect: (id: DesignId) => void;
}

export function DesignSwitcher({ activeDesign, onSelect }: DesignSwitcherProps) {
  const [collapsed, setCollapsed] = useState(false);
  const current = DESIGN_OPTIONS.find((d) => d.id === activeDesign) ?? DESIGN_OPTIONS[0];
  const isDark = current.tone === 'Dark';

  const containerClass = isDark
    ? 'bg-slate-950/88 border-white/14 text-slate-100 shadow-2xl'
    : 'bg-white/92 border-slate-900/12 text-slate-900 shadow-xl';

  const inactiveClass = isDark
    ? 'text-slate-400 hover:text-white hover:bg-white/6'
    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100';

  const activeClass = (() => {
    switch (activeDesign) {
      case 'single-obsidian':
        return 'bg-blue-500 text-white';
      case 'single-pearl':
        return 'bg-blue-700 text-white';
      case 'multi-bento':
        return 'bg-teal-700 text-white';
      case 'multi-noir':
        return 'bg-amber-400 text-zinc-950';
    }
  })();

  if (collapsed) {
    return (
      <div className="fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium backdrop-blur-xl transition-colors cursor-pointer whitespace-nowrap ${containerClass}`}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{current.shortLabel}: {current.name}</span>
          <ChevronUp className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-fit -translate-x-1/2"
      role="region"
      aria-label="Portfolio design switcher"
    >
      <div
        className={`flex items-center gap-1.5 rounded-2xl border p-1.5 backdrop-blur-xl transition-colors ${containerClass}`}
      >
        <div className="hidden items-center gap-1.5 pl-2 pr-1 text-[11px] font-medium opacity-75 sm:flex whitespace-nowrap shrink-0">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Designs</span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto">
          {DESIGN_OPTIONS.map((option) => {
            const isActive = option.id === activeDesign;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelect(option.id)}
                className={`rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? activeClass : inactiveClass
                }`}
                title={`${option.mode} · ${option.tone} — ${option.name}`}
              >
                <span className="sm:hidden">{option.shortLabel}</span>
                <span className="hidden sm:inline">
                  {option.shortLabel} · {option.name}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setCollapsed(true)}
          aria-label="Minimize design switcher"
          className={`rounded-lg p-1.5 transition-colors shrink-0 cursor-pointer ${inactiveClass}`}
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
