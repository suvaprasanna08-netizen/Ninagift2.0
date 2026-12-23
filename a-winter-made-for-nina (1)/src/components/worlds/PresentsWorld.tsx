import { useState } from 'react';
import { Lock, X } from 'lucide-react';
import { winterAudio } from '../../audio/winterAudio';
import { PRESENTS_DATA, type PresentItem } from '../../data/presentsData';
import type { ProgressState } from '../../hooks/useWinterProgress';
import { SCENE_IMAGES } from '../../types/world';
import { HiddenStarButton } from '../HiddenStarButton';

const PAPER_STYLE: Record<PresentItem['paper'], string> = {
  burgundy: 'linear-gradient(135deg, #741e31 0%, #4d1220 100%)',
  ivory: 'linear-gradient(135deg, #f3e9d6 0%, #ddd0b7 100%)',
  forest: 'linear-gradient(135deg, #1b4332 0%, #0e261c 100%)',
  rose: 'linear-gradient(135deg, #b57780 0%, #864d56 100%)',
  midnight: 'linear-gradient(135deg, #1c2e50 0%, #0e182c 100%)',
};

const RIBBON_COLOR: Record<PresentItem['ribbon'], string> = {
  gold: '#d8b778',
  silver: '#cfd7e3',
  rose: '#e8b6be',
  ivory: '#faf3e6',
};

interface PresentsWorldProps {
  progress: ProgressState;
  onOpenPresent: (id: string) => void;
  onCollectStar: (id: string, label: string) => void;
}

export function PresentsWorld({ progress, onOpenPresent, onCollectStar }: PresentsWorldProps) {
  const [filter, setFilter] = useState<'all' | 'open' | 'closed' | 'secret'>('all');
  const [activePresent, setActivePresent] = useState<PresentItem | null>(null);

  const isUnlocked = (item: PresentItem): boolean => {
    if (!item.secret || !item.unlockCondition) return true;
    switch (item.unlockCondition) {
      case 'bouquet':
        return Boolean(progress.bouquet);
      case 'chocolate':
        return Boolean(progress.chocolateBox);
      case 'puzzle':
        return progress.puzzleSolved;
      case 'key':
        return progress.foundKey;
      case 'stars':
        return progress.collectedStars.length >= 10;
      default:
        return true;
    }
  };

  const filtered = PRESENTS_DATA.filter((p) => {
    const opened = progress.openedPresents.includes(p.id);
    if (filter === 'open') return opened;
    if (filter === 'closed') return !opened;
    if (filter === 'secret') return Boolean(p.secret);
    return true;
  });

  const handleGiftClick = (item: PresentItem) => {
    if (!isUnlocked(item)) {
      winterAudio.playBell();
      setActivePresent(item);
      return;
    }
    winterAudio.playGiftOpen();
    onOpenPresent(item.id);
    setActivePresent(item);
  };

  return (
    <div className="min-h-screen bg-[#0c0a12] pb-20 pt-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Salon Hero Banner */}
        <div className="relative mb-10 overflow-hidden rounded-xl border border-[#d8b778]/25">
          <img
            src={SCENE_IMAGES.presents}
            alt="Комната подарков с коробками в бордовой и кремовой бумаге и золотыми лентами"
            referrerPolicy="no-referrer"
            className="h-64 w-full object-cover brightness-75 sm:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a12] via-[#0c0a12]/40 to-transparent" />
          <HiddenStarButton
            id="star-presents"
            label="Звезда подарков"
            collected={progress.collectedStars.includes('star-presents')}
            onCollect={onCollectStar}
            className="absolute right-6 top-6 z-10"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <p className="text-xs tracking-[0.2em] text-[#edd19a]">Мир пятый</p>
            <h1 className="font-display mt-1 text-4xl font-medium text-[#fffaf2] sm:text-5xl">
              Комната сотни подарков
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#e0d6c5]">
              Ни одной пустой коробки — внутри каждой письмо, стих, комплимент, зимняя мини-сказка или иллюстрация.
            </p>
          </div>
        </div>

        {/* Clean Filter Bar & Progress */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#d8b778]/15 pb-4">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', 'Все подарки'],
                ['closed', 'Неоткрытые'],
                ['open', 'Открытые'],
                ['secret', 'Секретные'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  filter === key ? 'bg-[#d8b778] text-[#16110c]' : 'text-[#d6cec0] hover:bg-white/5'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#c7beab] tabular-nums">
            Открыто {progress.openedPresents.length} из {PRESENTS_DATA.length}
          </p>
        </div>

        {/* Gift Boxes Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => {
            const unlocked = isUnlocked(item);
            const opened = progress.openedPresents.includes(item.id);
            const isLight = item.paper === 'ivory';
            const rColor = RIBBON_COLOR[item.ribbon];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleGiftClick(item)}
                style={{ background: PAPER_STYLE[item.paper] }}
                className="group relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-xl border border-[#d8b778]/35 p-5 text-left shadow-xl transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#edd19a]"
              >
                {/* Ribbon cross motif */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-7 w-4 opacity-80" style={{ backgroundColor: rColor }} />
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-7 h-3 opacity-80" style={{ backgroundColor: rColor }} />

                <div className="relative z-10 flex items-start justify-between gap-2">
                  <span className={`text-[11px] ${isLight ? 'text-[#5c1726]' : 'text-[#edd19a]'}`}>
                    {item.categoryLabel}
                  </span>
                  {!unlocked && <Lock className={`h-4 w-4 shrink-0 ${isLight ? 'text-[#5c1726]' : 'text-[#edd19a]'}`} />}
                </div>

                <div className="relative z-10 pr-8">
                  <h2 className={`font-display text-2xl leading-snug ${isLight ? 'text-[#281b18]' : 'text-[#fffaf2]'}`}>
                    {item.title}
                  </h2>
                  <p className={`mt-2 text-xs ${isLight ? 'text-[#5c4a40]' : 'text-[#e5dac9]/85'}`}>
                    {!unlocked ? 'Скрыт — нажмите для подсказки' : opened ? 'Открыто · перечитать' : 'Нажмите, чтобы развернуть'}
                  </p>
                </div>

                {/* Decorative Wax Seal */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#edd19a]/60 bg-[#6e1a2d] text-xs font-display text-[#edd19a] shadow-md"
                >
                  Н
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Opened Gift Modal */}
      {activePresent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setActivePresent(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="paper-texture relative max-h-[90vh] w-full max-w-xl animate-paper-reveal overflow-y-auto rounded-xl border border-[#b68e46]/60 p-8 text-[#2a1f1d] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActivePresent(null)}
              aria-label="Закрыть подарок"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg text-[#5c1726] hover:bg-black/5"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs tracking-[0.18em] text-[#7d2236]">{activePresent.categoryLabel}</p>

            {isUnlocked(activePresent) ? (
              <>
                <h3 className="font-display mt-2 text-3xl text-[#2a1f1d] sm:text-4xl">
                  {activePresent.contentTitle}
                </h3>

                {activePresent.visualKind && (
                  <div className="my-5 flex justify-center rounded-lg border border-[#b68e46]/25 bg-[#0e172a] py-6">
                    <MiniIllustration kind={activePresent.visualKind} />
                  </div>
                )}

                <p className="mt-5 whitespace-pre-line font-handwriting text-2xl leading-relaxed text-[#382723]">
                  {activePresent.body}
                </p>

                {activePresent.signature && (
                  <p className="mt-6 border-t border-[#b68e46]/25 pt-4 text-right font-display text-lg italic text-[#5c1726]">
                    {activePresent.signature}
                  </p>
                )}
              </>
            ) : (
              <>
                <h3 className="font-display mt-2 text-3xl text-[#2a1f1d]">{activePresent.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#5c4940]">
                  Эта коробочка ещё перевязана тайной лентой. Чтобы открыть её:
                </p>
                <p className="mt-3 rounded-lg border border-[#b68e46]/35 bg-white/60 p-4 font-display text-xl text-[#5c1726]">
                  {activePresent.unlockHint}
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function MiniIllustration({ kind }: { kind: NonNullable<PresentItem['visualKind']> }) {
  if (kind === 'snowflake') {
    return (
      <svg viewBox="0 0 80 80" className="h-20 w-20 text-[#f3dfb3]">
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 60} 40 40)`}>
            <line x1="40" y1="40" x2="40" y2="8" stroke="currentColor" strokeWidth="2" />
            <line x1="40" y1="20" x2="32" y2="14" stroke="currentColor" strokeWidth="1.6" />
            <line x1="40" y1="20" x2="48" y2="14" stroke="currentColor" strokeWidth="1.6" />
          </g>
        ))}
        <circle cx="40" cy="40" r="4" fill="#fffaf0" />
      </svg>
    );
  }
  if (kind === 'lily') {
    return (
      <svg viewBox="0 0 80 80" className="h-20 w-20">
        {Array.from({ length: 6 }).map((_, i) => (
          <ellipse key={i} cx="40" cy="20" rx="8" ry="18" fill="#fbf6ec" stroke="#d8b778" strokeWidth="0.9" transform={`rotate(${i * 60} 40 40)`} />
        ))}
        <circle cx="40" cy="40" r="7" fill="#d8b778" />
      </svg>
    );
  }
  if (kind === 'lantern') {
    return (
      <svg viewBox="0 0 80 80" className="h-20 w-20">
        <rect x="24" y="16" width="32" height="44" rx="12" fill="#f2c66d" stroke="#fff3d1" strokeWidth="1.4" />
        <ellipse cx="40" cy="40" rx="8" ry="12" fill="#fff8e3" />
        <rect x="30" y="12" width="20" height="5" rx="2" fill="#5c1726" />
        <rect x="30" y="59" width="20" height="5" rx="2" fill="#5c1726" />
      </svg>
    );
  }
  if (kind === 'moon') {
    return (
      <svg viewBox="0 0 80 80" className="h-20 w-20">
        <path d="M52 14 A26 26 0 1 0 66 56 A20 20 0 1 1 52 14 Z" fill="#f3d896" />
        <circle cx="58" cy="26" r="2.2" fill="#fffaf0" />
        <circle cx="66" cy="38" r="1.6" fill="#fffaf0" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20">
      <polygon points="40,12 18,44 62,44" fill="#d8b778" />
      <rect x="22" y="42" width="36" height="28" fill="#7d2236" />
      <rect x="34" y="52" width="12" height="18" fill="#ffdf8a" />
    </svg>
  );
}
