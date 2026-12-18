import React, { useEffect, useState } from 'react';
import { Coins, Dices, Sparkles, X } from 'lucide-react';

export type CasinoGameTab = 'roulette' | 'slots';

interface CasinoModalProps {
  isOpen: boolean;
  initialTab?: CasinoGameTab;
  onClose: () => void;
  gold: number;
}

const ROULETTE_POCKETS: { num: number; color: 'green' | 'red' | 'black' }[] = [
  { num: 0, color: 'green' },
  { num: 32, color: 'red' },
  { num: 15, color: 'black' },
  { num: 19, color: 'red' },
  { num: 4, color: 'black' },
  { num: 21, color: 'red' },
  { num: 2, color: 'black' },
  { num: 25, color: 'red' },
  { num: 17, color: 'black' },
  { num: 34, color: 'red' },
  { num: 6, color: 'black' },
  { num: 27, color: 'red' },
  { num: 13, color: 'black' },
  { num: 36, color: 'red' },
];

const SLOT_SYMBOLS = ['7', 'GEM', 'CROWN', 'BELL', 'CHERRY'] as const;

export const CasinoModal: React.FC<CasinoModalProps> = ({
  isOpen,
  initialTab = 'roulette',
  onClose,
  gold,
}) => {
  const [tab, setTab] = useState<CasinoGameTab>(initialTab);
  const [demoSpinResult, setDemoSpinResult] = useState<string | null>(null);
  const [demoReels, setDemoReels] = useState<string[]>(['7', 'CROWN', '7']);

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setDemoSpinResult(null);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleDemoRoulette = () => {
    const pick = ROULETTE_POCKETS[Math.floor(Math.random() * ROULETTE_POCKETS.length)];
    setDemoSpinResult(
      `Preview Spin landed on ${pick.num} (${pick.color.toUpperCase()}) · No Gold wagered`
    );
  };

  const handleDemoSlots = () => {
    const r0 = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
    const r1 = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
    const r2 = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
    setDemoReels([r0, r1, r2]);
    setDemoSpinResult(`Preview Reels: [ ${r0} | ${r1} | ${r2} ] · No Gold wagered`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-[2px] p-4"
      onMouseDown={(e) => e.stopPropagation()}
    >
      <div className="w-full max-w-xl bg-[#161016] border border-red-500/60 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#100a0d] border-b border-red-900/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-red-950/80 border border-red-500/70 flex items-center justify-center">
              <Dices className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white leading-tight">
                  Royal Pixel Casino
                </h2>
                <span className="px-1.5 py-0.5 text-[10px] font-mono uppercase bg-amber-950/80 border border-amber-500/60 text-amber-300">
                  Coming Soon
                </span>
              </div>
              <p className="text-xs font-mono text-slate-400">
                High-roller Roulette &amp; Golden Slots · Preview Lounge
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-2.5 py-1 bg-[#1b1218] border border-amber-500/40 text-xs font-mono text-amber-300 flex items-center gap-1.5 tabular-nums">
              <Coins className="w-3.5 h-3.5 text-amber-400" />
              <span>{gold.toLocaleString()}g</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white bg-[#1e161d] border border-[#3a2835] hover:border-red-400 cursor-pointer"
              aria-label="Close Casino"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Game Tabs */}
        <div className="flex items-center gap-1 px-5 pt-2.5 bg-[#120c10] border-b border-red-950/70">
          <button
            type="button"
            onClick={() => {
              setTab('roulette');
              setDemoSpinResult(null);
            }}
            className={`px-3.5 py-2 text-xs font-mono font-semibold border-b-2 transition-colors cursor-pointer ${
              tab === 'roulette'
                ? 'border-red-400 text-red-200 bg-red-950/40'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Roulette Wheel
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('slots');
              setDemoSpinResult(null);
            }}
            className={`px-3.5 py-2 text-xs font-mono font-semibold border-b-2 transition-colors cursor-pointer ${
              tab === 'slots'
                ? 'border-amber-400 text-amber-200 bg-amber-950/30'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Golden Slots
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {tab === 'roulette' ? (
            <div className="bg-[#0e0a0d] border border-red-900/50 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-red-200">
                    Crimson Crown Roulette
                  </div>
                  <div className="text-xs font-mono text-slate-400">
                    Bet Gold on Red, Black, Even/Odd, or Lucky Numbers (2x–35x payouts).
                  </div>
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 bg-red-950/70 border border-red-600/60 text-red-300">
                  Placeholder
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1.5 pt-1">
                {ROULETTE_POCKETS.map((p) => (
                  <div
                    key={p.num}
                    className={`py-2 text-center text-xs font-mono font-bold border ${
                      p.color === 'green'
                        ? 'bg-emerald-900/80 border-emerald-500 text-emerald-200'
                        : p.color === 'red'
                        ? 'bg-red-900/75 border-red-500/80 text-red-100'
                        : 'bg-[#171923] border-[#383e54] text-slate-200'
                    }`}
                  >
                    {p.num}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-red-950/70">
                <span className="text-[11px] font-mono text-slate-400">
                  Live Gold wagering unlocks in the Casino update.
                </span>
                <button
                  type="button"
                  onClick={handleDemoRoulette}
                  className="px-3 py-1.5 text-xs font-mono font-semibold bg-red-700 hover:bg-red-600 text-white border border-red-400 cursor-pointer shrink-0"
                >
                  Free Preview Spin
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#0e0a0d] border border-amber-900/50 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-amber-200">
                    Astral Jackpot Slots
                  </div>
                  <div className="text-xs font-mono text-slate-400">
                    Spin 3 golden reels for Gold jackpots &amp; Royal Casino tokens.
                  </div>
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 bg-amber-950/70 border border-amber-600/60 text-amber-300">
                  Placeholder
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 py-2">
                {demoReels.map((sym, idx) => (
                  <div
                    key={idx}
                    className="h-20 bg-[#181219] border-2 border-amber-500/70 flex flex-col items-center justify-center gap-1 shadow-inner"
                  >
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="text-sm font-mono font-bold tracking-wider text-amber-200">
                      {sym}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-amber-950/70">
                <span className="text-[11px] font-mono text-slate-400">
                  Live Gold jackpots unlock in the Casino update.
                </span>
                <button
                  type="button"
                  onClick={handleDemoSlots}
                  className="px-3 py-1.5 text-xs font-mono font-semibold bg-amber-700 hover:bg-amber-600 text-white border border-amber-400 cursor-pointer shrink-0"
                >
                  Free Preview Pull
                </button>
              </div>
            </div>
          )}

          {demoSpinResult && (
            <div className="px-3 py-2 bg-[#141926] border border-sky-500/60 text-xs font-mono text-sky-200">
              {demoSpinResult}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
