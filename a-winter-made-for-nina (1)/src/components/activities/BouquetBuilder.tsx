import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { winterAudio } from '../../audio/winterAudio';
import { FLOWERS_DATA } from '../../data/gardenAndCalendarData';
import type { SavedBouquet } from '../../hooks/useWinterProgress';

const WRAPS = [
  { id: 'ivory', label: 'Слоновая кость', color: '#e9dec9' },
  { id: 'sage', label: 'Лесной шалфей', color: '#3b5748' },
  { id: 'rose', label: 'Пыльная роза', color: '#9c6870' },
];

const RIBBONS = [
  { id: 'gold', label: 'Золото шампань', color: '#d8b778' },
  { id: 'burgundy', label: 'Бордо', color: '#6b1c2d' },
  { id: 'lavender', label: 'Мягкая лаванда', color: '#b8b3d1' },
];

interface BouquetBuilderProps {
  savedBouquet: SavedBouquet | null;
  onSave: (bouquet: SavedBouquet) => void;
}

export function BouquetBuilder({ savedBouquet, onSave }: BouquetBuilderProps) {
  const [selected, setSelected] = useState<string[]>(
    savedBouquet?.flowers ?? ['white-lily', 'pink-orchid', 'white-rose', 'pink-rose', 'white-orchid']
  );
  const [wrap, setWrap] = useState<string>(savedBouquet?.wrap ?? 'ivory');
  const [ribbon, setRibbon] = useState<string>(savedBouquet?.ribbon ?? 'gold');
  const [revealed, setRevealed] = useState(Boolean(savedBouquet));

  const addFlower = (id: string) => {
    if (selected.length >= 7) return;
    winterAudio.playBell();
    setSelected((prev) => [...prev, id]);
    setRevealed(false);
  };

  const removeLast = () => {
    setSelected((prev) => prev.slice(0, -1));
    setRevealed(false);
  };

  const handleFinish = () => {
    winterAudio.playGiftOpen();
    onSave({ flowers: selected, wrap, ribbon });
    setRevealed(true);
  };

  const wrapColor = WRAPS.find((w) => w.id === wrap)?.color ?? '#e9dec9';
  const ribbonColor = RIBBONS.find((r) => r.id === ribbon)?.color ?? '#d8b778';

  const stemPositions = [
    { x: 140, y: 84, rot: 0, s: 1.05 },
    { x: 102, y: 98, rot: -22, s: 0.96 },
    { x: 178, y: 98, rot: 22, s: 0.96 },
    { x: 118, y: 122, rot: -12, s: 0.92 },
    { x: 162, y: 122, rot: 12, s: 0.92 },
    { x: 78, y: 124, rot: -34, s: 0.85 },
    { x: 202, y: 124, rot: 34, s: 0.85 },
  ];

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
      {/* Live SVG Bouquet */}
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#d8b778]/25 bg-[#0e1a29] p-6">
        <svg viewBox="0 0 280 280" className="h-72 w-72">
          {/* Stems */}
          {selected.map((_, idx) => {
            const pos = stemPositions[idx % stemPositions.length];
            return (
              <line
                key={`stem-${idx}`}
                x1={pos.x}
                y1={pos.y}
                x2="140"
                y2="232"
                stroke="#3a6b4c"
                strokeWidth="4"
                strokeLinecap="round"
              />
            );
          })}

          {/* Foliage */}
          <ellipse cx="96" cy="148" rx="18" ry="8" transform="rotate(-38 96 148)" fill="#2a523b" />
          <ellipse cx="184" cy="148" rx="18" ry="8" transform="rotate(38 184 148)" fill="#2a523b" />
          <ellipse cx="140" cy="150" rx="22" ry="10" fill="#234632" />

          {/* Wrapping cone */}
          <polygon points="74,148 206,148 164,250 116,250" fill={wrapColor} stroke="#c8b99e" strokeWidth="1" />
          <polygon points="74,148 140,174 116,250" fill="black" opacity="0.08" />

          {/* Ribbon wrap & bow */}
          <rect x="115" y="198" width="50" height="10" rx="2" fill={ribbonColor} />
          <path d="M140 202 C116 184, 98 202, 122 212 Z" fill={ribbonColor} />
          <path d="M140 202 C164 184, 182 202, 158 212 Z" fill={ribbonColor} />
          <circle cx="140" cy="203" r="6" fill={ribbonColor} stroke="#fff8e8" strokeWidth="0.9" />

          {/* Flower blossoms */}
          {selected.map((flowerId, idx) => {
            const f = FLOWERS_DATA.find((x) => x.id === flowerId) ?? FLOWERS_DATA[0];
            const pos = stemPositions[idx % stemPositions.length];
            return (
              <g key={`blossom-${idx}`} transform={`translate(${pos.x}, ${pos.y}) rotate(${pos.rot}) scale(${pos.s})`}>
                {Array.from({ length: 6 }).map((__, p) => (
                  <ellipse
                    key={p}
                    cx="0"
                    cy="-14"
                    rx={f.kind.includes('rose') ? 10 : 8}
                    ry="15"
                    fill={f.color}
                    stroke={f.accent}
                    strokeWidth="0.7"
                    transform={`rotate(${p * 60})`}
                  />
                ))}
                <circle cx="0" cy="0" r="6" fill={f.accent} />
              </g>
            );
          })}
        </svg>

        {revealed && (
          <p className="mt-2 max-w-sm animate-fade-rise text-center font-handwriting text-2xl text-[#edd19a]">
            Этот букет создан специально для тебя, Нина.
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="space-y-5">
        <div>
          <h4 className="font-display text-2xl text-[#fffaf2]">Соберите зимний букет</h4>
          <p className="mt-1 text-sm text-[#cfc6b4]">
            Добавьте до 7 цветов ({selected.length}/7), подберите бумагу и атласную ленту.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {FLOWERS_DATA.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => addFlower(f.id)}
              disabled={selected.length >= 7}
              className="flex items-center gap-2 rounded-lg border border-[#d8b778]/20 bg-[#0c1629] px-3 py-2 text-left text-xs text-[#f5ede0] transition-colors hover:border-[#d8b778] disabled:opacity-40"
            >
              <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/30" style={{ backgroundColor: f.color }} />
              <span className="truncate">{f.name}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-xs text-[#c7beab]">Упаковка</p>
            <div className="flex flex-wrap gap-1.5">
              {WRAPS.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setWrap(w.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                    wrap === w.id ? 'border-[#edd19a] bg-[#d8b778]/15 text-[#fffaf2]' : 'border-white/15 text-[#c7beab]'
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs text-[#c7beab]">Лента</p>
            <div className="flex flex-wrap gap-1.5">
              {RIBBONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRibbon(r.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                    ribbon === r.id ? 'border-[#edd19a] bg-[#d8b778]/15 text-[#fffaf2]' : 'border-white/15 text-[#c7beab]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleFinish}
            disabled={selected.length === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-[#d8b778] px-6 py-2.5 text-sm font-medium text-[#16110c] hover:bg-[#edd19a] disabled:opacity-45"
          >
            <Check className="h-4 w-4" />
            Завершить букет
          </button>
          <button
            type="button"
            onClick={removeLast}
            disabled={selected.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm text-[#d6cec0] hover:bg-white/5 disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Убрать цветок
          </button>
        </div>
      </div>
    </div>
  );
}
