import { useState } from 'react';
import { winterAudio } from '../../audio/winterAudio';
import { FLOWERS_DATA, type FlowerDef } from '../../data/gardenAndCalendarData';
import type { SavedBouquet } from '../../hooks/useWinterProgress';
import { SCENE_IMAGES } from '../../types/world';
import { BouquetBuilder } from '../activities/BouquetBuilder';
import { HiddenStarButton } from '../HiddenStarButton';
import { SnowfallCanvas } from '../SnowfallCanvas';

interface FlowerGardenWorldProps {
  collectedStars: string[];
  onCollectStar: (id: string, label: string) => void;
  savedBouquet: SavedBouquet | null;
  onSaveBouquet: (b: SavedBouquet) => void;
}

export function FlowerGardenWorld({
  collectedStars,
  onCollectStar,
  savedBouquet,
  onSaveBouquet,
}: FlowerGardenWorldProps) {
  const [activeFlower, setActiveFlower] = useState<FlowerDef>(FLOWERS_DATA[0]);

  return (
    <div className="min-h-screen bg-[#0a141d] pb-20 pt-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-8 border-b border-[#d8b778]/20 pb-5">
          <p className="text-xs tracking-[0.2em] text-[#d4a5a8]">Мир четвёртый</p>
          <h1 className="font-display mt-1 text-4xl font-medium text-[#fffaf2] sm:text-5xl">
            Вечный цветочный сад
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#cfc6b4]">
            Снежные дорожки под стеклянным куполом, где даже в декабре цветут белые лилии, орхидеи и садовые розы.
          </p>
        </div>

        {/* Hero Conservatory Illustration */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#d8b778]/25 shadow-2xl">
          <img
            src={SCENE_IMAGES.garden}
            alt="Волшебный зимний ботанический сад под стеклянным куполом с белыми лилиями, орхидеями, розами и фонтаном"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080f1d]/80 via-transparent to-transparent" />
          <SnowfallCanvas density={48} speed={0.45} sparkle />

          <HiddenStarButton
            id="star-garden"
            label="Звезда сада"
            collected={collectedStars.includes('star-garden')}
            onCollect={onCollectStar}
            className="absolute left-[49%] top-[36%] z-10"
          />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <p className="max-w-xl font-handwriting text-2xl text-[#f7ecd7] sm:text-3xl">
              «{activeFlower.message}»
            </p>
            <p className="mt-1 text-xs text-[#d8b778]">— {activeFlower.name}</p>
          </div>
        </div>

        {/* Interactive Blooming Flower Collection */}
        <div className="mt-10">
          <h2 className="font-display text-3xl text-[#fffaf2]">Нажмите на цветок, чтобы раскрыть его послание</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {FLOWERS_DATA.map((f) => {
              const isSelected = activeFlower.id === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    winterAudio.playBell();
                    setActiveFlower(f);
                  }}
                  className={`group flex flex-col items-center rounded-xl border p-4 text-center transition-all duration-300 ${
                    isSelected
                      ? 'border-[#edd19a] bg-[#16272e] shadow-xl'
                      : 'border-white/10 bg-[#0d1822] hover:border-[#d8b778]/50'
                  }`}
                >
                  <svg
                    viewBox="0 0 64 64"
                    className={`h-14 w-14 transition-transform duration-300 ${
                      isSelected ? 'scale-115' : 'group-hover:scale-110'
                    }`}
                  >
                    {Array.from({ length: 6 }).map((_, p) => (
                      <ellipse
                        key={p}
                        cx="32"
                        cy="18"
                        rx={f.kind.includes('rose') ? 9 : 7}
                        ry="14"
                        fill={f.color}
                        stroke={f.accent}
                        strokeWidth="0.9"
                        transform={`rotate(${p * 60} 32 32)`}
                      />
                    ))}
                    <circle cx="32" cy="32" r="6" fill={f.accent} />
                  </svg>
                  <span className="mt-2 font-display text-base leading-tight text-[#fffaf2]">{f.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Bouquet Builder */}
        <div className="mt-14 border-t border-[#d8b778]/20 pt-10">
          <BouquetBuilder savedBouquet={savedBouquet} onSave={onSaveBouquet} />
        </div>
      </div>
    </div>
  );
}
