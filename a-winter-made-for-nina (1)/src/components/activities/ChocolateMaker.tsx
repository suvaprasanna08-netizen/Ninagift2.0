import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { winterAudio } from '../../audio/winterAudio';
import type { SavedChocolateBox } from '../../hooks/useWinterProgress';

const BONBON_TYPES = [
  { id: 'dark-gold', label: 'Тёмный трюфель', fill: '#331c15', glaze: '#d8b778' },
  { id: 'milk-caramel', label: 'Солёная карамель', fill: '#6c3e26', glaze: '#f0b86e' },
  { id: 'white-vanilla', label: 'Белая ваниль', fill: '#f0e5d2', glaze: '#c9a67a' },
  { id: 'raspberry', label: 'Малиновый ганаш', fill: '#4e1f2d', glaze: '#e28da1' },
  { id: 'pistachio', label: 'Фисташка', fill: '#492d1f', glaze: '#93b37a' },
  { id: 'hazelnut', label: 'Пралине с орехом', fill: '#573422', glaze: '#d4a36a' },
];

const RIBBON_OPTIONS = [
  { id: 'gold', label: 'Золото шампань', color: '#d8b778' },
  { id: 'burgundy', label: 'Бордовый шёлк', color: '#7d2236' },
  { id: 'ivory', label: 'Слоновая кость', color: '#f1e8d6' },
];

interface ChocolateMakerProps {
  savedBox: SavedChocolateBox | null;
  onSave: (box: SavedChocolateBox) => void;
}

export function ChocolateMaker({ savedBox, onSave }: ChocolateMakerProps) {
  const [bonbons, setBonbons] = useState<string[]>(
    savedBox?.bonbons ?? ['dark-gold', 'white-vanilla', 'raspberry', 'milk-caramel']
  );
  const [ribbon, setRibbon] = useState<string>(savedBox?.ribbon ?? 'gold');
  const [note, setNote] = useState<string>(savedBox?.note ?? 'Самой светлой Нине — сладкой зимы!');
  const [savedNotice, setSavedNotice] = useState(false);

  const addBonbon = (id: string) => {
    if (bonbons.length >= 6) return;
    winterAudio.playBell();
    setBonbons((prev) => [...prev, id]);
  };

  const removeAt = (idx: number) => {
    setBonbons((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    winterAudio.playGiftOpen();
    onSave({ bonbons, ribbon, note });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const ribbonColor = RIBBON_OPTIONS.find((r) => r.id === ribbon)?.color ?? '#d8b778';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* Live Chocolate Box */}
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#d8b778]/25 bg-[#231411] p-7">
        <div
          className="relative w-full max-w-md rounded-xl border-2 bg-[#160b09] p-6 shadow-2xl"
          style={{ borderColor: ribbonColor }}
        >
          {/* Decorative Ribbon Corner */}
          <div
            aria-hidden="true"
            className="mb-4 flex items-center justify-between border-b pb-3 text-xs"
            style={{ borderColor: `${ribbonColor}55`, color: ribbonColor }}
          >
            <span className="font-display text-lg tracking-wide">Atelier Chocolat · Нине</span>
            <span className="tabular-nums">{bonbons.length}/6 конфет</span>
          </div>

          <div className="grid grid-cols-3 gap-4 py-2">
            {Array.from({ length: 6 }).map((_, idx) => {
              const id = bonbons[idx];
              const item = BONBON_TYPES.find((b) => b.id === id);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => id && removeAt(idx)}
                  disabled={!id}
                  title={item ? `Убрать: ${item.label}` : 'Пустая ячейка'}
                  className="flex aspect-square items-center justify-center rounded-lg border border-[#d8b778]/20 bg-[#2a1714] transition-transform hover:scale-105 disabled:cursor-default disabled:hover:scale-100"
                >
                  {item ? (
                    <svg viewBox="0 0 64 64" className="h-14 w-14">
                      <circle cx="32" cy="32" r="24" fill={item.fill} stroke={item.glaze} strokeWidth="2.2" />
                      <path
                        d="M16 26 Q28 16 42 28 T50 38"
                        stroke={item.glaze}
                        strokeWidth="2.4"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <circle cx="24" cy="24" r="3" fill="#fffaf0" opacity="0.25" />
                    </svg>
                  ) : (
                    <span className="text-xs text-[#8f7968]">+</span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-center font-handwriting text-xl text-[#f3e1bf]">{note || 'Сладких мгновений!'}</p>
        </div>
        <p className="mt-3 text-xs text-[#bba99a]">Нажмите на конфету внутри коробки, чтобы заменить её</p>
      </div>

      {/* Controls */}
      <div className="space-y-6">
        <div>
          <h4 className="font-display text-2xl text-[#fffaf2]">Соберите шоколадный подарок</h4>
          <p className="mt-1 text-sm text-[#cfc6b4]">Выберите до 6 вкусов, оттенок ленты и короткую подпись на открытке.</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {BONBON_TYPES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => addBonbon(b.id)}
              disabled={bonbons.length >= 6}
              className="flex items-center gap-2 rounded-lg border border-[#d8b778]/20 bg-[#0d1629] px-3 py-2.5 text-left text-xs text-[#f2eadb] transition-colors hover:border-[#d8b778] disabled:opacity-45"
            >
              <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/25" style={{ backgroundColor: b.glaze }} />
              <span className="truncate">{b.label}</span>
            </button>
          ))}
        </div>

        <div>
          <p className="mb-2 text-xs text-[#c7beab]">Лента для коробки</p>
          <div className="flex flex-wrap gap-2">
            {RIBBON_OPTIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRibbon(r.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs transition-colors ${
                  ribbon === r.id ? 'border-[#edd19a] bg-[#d8b778]/15 text-[#fffaf2]' : 'border-white/15 text-[#c7beab]'
                }`}
              >
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: r.color }} />
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-xs text-[#c7beab]">Подпись на карточке</span>
          <input
            type="text"
            maxLength={60}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full rounded-lg border border-[#d8b778]/25 bg-[#080f1d] px-4 py-2.5 text-sm text-[#fffaf2] focus:border-[#edd19a] focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            disabled={bonbons.length === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-[#d8b778] px-6 py-2.5 text-sm font-medium text-[#16110c] transition-colors hover:bg-[#edd19a] disabled:opacity-45"
          >
            <Check className="h-4 w-4" />
            {savedNotice ? 'Сохранено для Нины' : 'Сохранить коробку'}
          </button>
          <button
            type="button"
            onClick={() => setBonbons([])}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm text-[#d6cec0] hover:bg-white/5"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Очистить
          </button>
        </div>
      </div>
    </div>
  );
}
