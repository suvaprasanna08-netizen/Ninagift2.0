import { useEffect, useRef, useState } from 'react';
import { Bell, Mail, Music, RotateCcw, Send, Sparkles, Star, TrainFront } from 'lucide-react';
import { MELODY_OPTIONS, type MelodyId, winterAudio } from '../../audio/winterAudio';
import { CALENDAR_SURPRISES } from '../../data/gardenAndCalendarData';
import type { ProgressState, SavedBouquet, SavedChocolateBox } from '../../hooks/useWinterProgress';
import { HIDDEN_STARS, SCENE_IMAGES, type WorldId } from '../../types/world';
import { BouquetBuilder } from '../activities/BouquetBuilder';
import { ChocolateMaker } from '../activities/ChocolateMaker';

type ActivityId =
  | 'globe'
  | 'calendar'
  | 'fountain'
  | 'mailbox'
  | 'chocolate'
  | 'bouquet'
  | 'puzzle'
  | 'stars'
  | 'train'
  | 'musicbox';

const ACTIVITY_TABS: { id: ActivityId; label: string }[] = [
  { id: 'globe', label: 'Снежный шар' },
  { id: 'calendar', label: 'Календарь' },
  { id: 'fountain', label: 'Фонтан желаний' },
  { id: 'mailbox', label: 'Почтовый ящик' },
  { id: 'chocolate', label: 'Шоколад' },
  { id: 'bouquet', label: 'Букет' },
  { id: 'puzzle', label: 'Мозаика' },
  { id: 'stars', label: 'Звёзды' },
  { id: 'train', label: 'Поезд' },
  { id: 'musicbox', label: 'Шкатулка' },
];

interface ActivitiesWorldProps {
  progress: ProgressState;
  onNavigate: (world: WorldId) => void;
  onOpenCalendarDoor: (day: number) => void;
  onAddLantern: (wish: string) => void;
  onSaveChocolateBox: (box: SavedChocolateBox) => void;
  onSaveBouquet: (b: SavedBouquet) => void;
  onCollectStar: (id: string, label: string) => void;
  onPuzzleSolved: () => void;
}

export function ActivitiesWorld({
  progress,
  onNavigate,
  onOpenCalendarDoor,
  onAddLantern,
  onSaveChocolateBox,
  onSaveBouquet,
  onCollectStar,
  onPuzzleSolved,
}: ActivitiesWorldProps) {
  const [active, setActive] = useState<ActivityId>('globe');

  return (
    <div className="min-h-screen bg-[#080f1d] pb-20 pt-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-6 border-b border-[#d8b778]/20 pb-5">
          <p className="text-xs tracking-[0.2em] text-[#d8b778]">Мир шестой</p>
          <h1 className="font-display mt-1 text-4xl font-medium text-[#fffaf2] sm:text-5xl">
            Зимние занятия и чудеса
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#cfc6b4]">
            Десять интерактивных забав — потрясите снежный шар, откройте дверцы календаря, соберите мозаику и заведите музыкальную шкатулку.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-1.5 border-b border-white/10 pb-3">
          {ACTIVITY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                winterAudio.playPageTurn();
                setActive(tab.id);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                active === tab.id ? 'bg-[#d8b778] text-[#16110c]' : 'text-[#d4cab7] hover:bg-white/5 hover:text-[#fffaf2]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-[#d8b778]/25 bg-[#0c1629]/85 p-6 sm:p-10">
          {active === 'globe' && <SnowGlobeActivity />}
          {active === 'calendar' && (
            <CalendarActivity opened={progress.openedCalendarDoors} onOpen={onOpenCalendarDoor} />
          )}
          {active === 'fountain' && <WishFountainActivity lanterns={progress.lanterns} onAdd={onAddLantern} />}
          {active === 'mailbox' && <SecretMailboxActivity onNavigate={onNavigate} />}
          {active === 'chocolate' && (
            <ChocolateMaker savedBox={progress.chocolateBox} onSave={onSaveChocolateBox} />
          )}
          {active === 'bouquet' && <BouquetBuilder savedBouquet={progress.bouquet} onSave={onSaveBouquet} />}
          {active === 'puzzle' && (
            <WinterPuzzleActivity
              solved={progress.puzzleSolved}
              onSolved={() => {
                onPuzzleSolved();
                onCollectStar('star-puzzle', 'Звезда терпения');
              }}
            />
          )}
          {active === 'stars' && (
            <StarCollectorActivity collected={progress.collectedStars} onNavigate={onNavigate} />
          )}
          {active === 'train' && <MiniatureTrainActivity />}
          {active === 'musicbox' && <MusicBoxActivity />}
        </div>
      </div>
    </div>
  );
}

/* 1. Interactive Snow Globe */
function SnowGlobeActivity() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const swirlRef = useRef(1.2);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = 300);
    const h = (canvas.height = 300);
    const flakes = Array.from({ length: 120 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 0.8,
      a: Math.random() * Math.PI * 2,
      s: Math.random() * 1.1 + 0.4,
    }));

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      swirlRef.current = Math.max(0.55, swirlRef.current * 0.992);
      const sw = swirlRef.current;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.a += 0.015 * sw;
        f.y += f.s * (sw > 1 ? 0.55 : 0.95);
        f.x += Math.sin(f.a) * sw * 1.45;
        if (f.y > h) {
          f.y = 10;
          f.x = Math.random() * w;
        }
        if (f.x < 0) f.x = w;
        if (f.x > w) f.x = 0;
        ctx.fillStyle = i % 9 === 0 ? '#f4d996' : '#f8fbff';
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const shakeGlobe = () => {
    winterAudio.playStarChime();
    swirlRef.current = 4.6;
    setShaking(true);
    window.setTimeout(() => setShaking(false), 650);
  };

  return (
    <div className="flex flex-col items-center text-center">
      <div
        onClick={shakeGlobe}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && shakeGlobe()}
        className={`relative flex cursor-pointer flex-col items-center transition-transform duration-300 ${
          shaking ? 'rotate-3 scale-105' : 'hover:scale-[1.02]'
        }`}
      >
        {/* Glass Sphere */}
        <div className="relative h-72 w-72 overflow-hidden rounded-full border-2 border-[#d8b778]/50 bg-[#0d1c38] shadow-[inset_0_0_40px_rgba(255,255,255,0.22),0_20px_50px_rgba(0,0,0,0.65)]">
          <img
            src={SCENE_IMAGES.village}
            alt="Зимняя деревня внутри снежного шара"
            referrerPolicy="no-referrer"
            className="h-full w-full scale-110 object-cover opacity-90"
          />
          <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
          <div className="pointer-events-none absolute left-8 top-6 h-16 w-28 -rotate-24 rounded-full bg-white/18 blur-md" />
        </div>
        {/* Brass & Walnut Pedestal */}
        <div className="-mt-4 h-12 w-48 rounded-t-md rounded-b-xl border border-[#d8b778]/60 bg-gradient-to-b from-[#6e4b2a] via-[#4a2e1a] to-[#2e1c11] shadow-2xl flex items-center justify-center">
          <span className="font-display text-sm tracking-[0.2em] text-[#edd19a]">НИНЕ · 2027</span>
        </div>
      </div>
      <p className="mt-5 text-sm text-[#d8cfbe]">Нажмите на шар или кнопку ниже, чтобы встряхнуть метель.</p>
      <button
        type="button"
        onClick={shakeGlobe}
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#d8b778] px-6 py-2.5 text-sm font-medium text-[#16110c] hover:bg-[#edd19a]"
      >
        <Sparkles className="h-4 w-4" />
        Встряхнуть снежный шар
      </button>
    </div>
  );
}

/* 2. Christmas Calendar */
function CalendarActivity({ opened, onOpen }: { opened: number[]; onOpen: (d: number) => void }) {
  const [currentDay, setCurrentDay] = useState<number | null>(null);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-3xl text-[#fffaf2]">Рождественский календарь</h3>
          <p className="text-sm text-[#cfc6b4]">Откройте любую дверцу и заберите маленькое пожелание на день.</p>
        </div>
        <span className="text-xs text-[#d8b778] tabular-nums">Открыто: {opened.length} / 25</span>
      </div>

      <div className="grid grid-cols-5 gap-2.5 sm:gap-3.5">
        {CALENDAR_SURPRISES.map((_, i) => {
          const day = i + 1;
          const isOpen = opened.includes(day);
          return (
            <button
              key={day}
              type="button"
              onClick={() => {
                winterAudio.playBell();
                onOpen(day);
                setCurrentDay(day);
              }}
              className={`flex aspect-square flex-col items-center justify-center rounded-lg border transition-all ${
                currentDay === day
                  ? 'border-[#edd19a] bg-[#7d2236] text-[#fffaf2] shadow-lg'
                  : isOpen
                  ? 'border-[#d8b778]/50 bg-[#1a2c44] text-[#edd19a]'
                  : 'border-[#d8b778]/20 bg-[#111c30] text-[#f7f1e5] hover:border-[#d8b778]/60 hover:bg-[#1a2740]'
              }`}
            >
              <span className="font-display text-2xl tabular-nums">{day}</span>
              {isOpen && <span className="text-[10px] text-[#edd19a]/80">открыто</span>}
            </button>
          );
        })}
      </div>

      {currentDay !== null && (
        <div className="mt-6 animate-paper-reveal rounded-xl border border-[#b68e46]/45 paper-texture p-6 text-[#2a1f1d]">
          <p className="text-xs text-[#7d2236]">Дверца № {currentDay}</p>
          <p className="mt-2 font-handwriting text-2xl leading-relaxed">{CALENDAR_SURPRISES[currentDay - 1]}</p>
        </div>
      )}
    </div>
  );
}

/* 3. Wish Fountain */
function WishFountainActivity({
  lanterns,
  onAdd,
}: {
  lanterns: ProgressState['lanterns'];
  onAdd: (wish: string) => void;
}) {
  const [wish, setWish] = useState('');
  const [justReleased, setJustReleased] = useState(false);

  const submit = () => {
    const clean = wish.trim();
    if (!clean) return;
    winterAudio.playStarChime();
    onAdd(clean);
    setWish('');
    setJustReleased(true);
    window.setTimeout(() => setJustReleased(false), 3800);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div>
        <h3 className="font-display text-3xl text-[#fffaf2]">Фонтан желаний</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#cfc6b4]">
          Загадайте желание, запишите его на бумажном фонарике и отпустите в небо. Все ваши фонарики бережно сохраняются здесь.
        </p>
        <textarea
          rows={3}
          value={wish}
          onChange={(e) => setWish(e.target.value)}
          placeholder="Моё желание на 2027 год..."
          className="mt-5 w-full rounded-lg border border-[#d8b778]/35 bg-[#080f1d] p-4 text-sm text-[#fffaf2] placeholder:text-[#8f99ad] focus:border-[#edd19a] focus:outline-none"
        />
        <button
          type="button"
          onClick={submit}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#d8b778] px-6 py-2.5 text-sm font-medium text-[#16110c] hover:bg-[#edd19a]"
        >
          <Send className="h-4 w-4" />
          Отпустить фонарик
        </button>
        {justReleased && (
          <p className="mt-3 animate-fade-rise font-handwriting text-xl text-[#edd19a]">
            Ваш фонарик медленно поднимается к звёздам...
          </p>
        )}
      </div>

      <div className="rounded-xl border border-[#d8b778]/20 bg-[#080f1d]/75 p-5">
        <p className="mb-3 text-xs text-[#d8b778] tabular-nums">Сохранено фонариков: {lanterns.length}</p>
        {lanterns.length === 0 ? (
          <p className="text-sm text-[#9ca4b3]">Пока ни одного фонарика не запущено. Загадайте первое желание!</p>
        ) : (
          <ul className="max-h-64 space-y-2.5 overflow-y-auto pr-1">
            {lanterns.map((l) => (
              <li key={l.id} className="rounded-lg border border-white/10 bg-[#111c33] px-4 py-3">
                <p className="font-handwriting text-xl text-[#f7e7c5]">{l.wish}</p>
                <p className="mt-1 text-[11px] text-[#9ea6b5]">{l.createdAt}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* 4. Secret Mailbox */
function SecretMailboxActivity({ onNavigate }: { onNavigate: (w: WorldId) => void }) {
  const [opened, setOpened] = useState(false);

  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#d8b778]/35 bg-[#5c1726]/45">
        <Mail className="h-12 w-12 text-[#edd19a]" />
      </div>
      <h3 className="font-display mt-5 text-3xl text-[#fffaf2]">Тайный почтовый ящик</h3>
      <p className="mt-2 max-w-lg text-sm text-[#cfc6b4]">
        Сюда приходят самые тёплые письма с сургучной печатью — из зимней Москвы, дворца и кануна 2027 года.
      </p>
      {!opened ? (
        <button
          type="button"
          onClick={() => {
            winterAudio.playPageTurn();
            setOpened(true);
          }}
          className="mt-6 rounded-lg bg-[#d8b778] px-6 py-2.5 text-sm font-medium text-[#16110c] hover:bg-[#edd19a]"
        >
          Проверить почту
        </button>
      ) : (
        <div className="mt-6 animate-paper-reveal space-y-4">
          <p className="font-handwriting text-2xl text-[#edd19a]">Внутри ждут 7 рукописных писем для Нины!</p>
          <button
            type="button"
            onClick={() => onNavigate('letters')}
            className="rounded-lg bg-[#d8b778] px-6 py-2.5 text-sm font-medium text-[#16110c] hover:bg-[#edd19a]"
          >
            Открыть коллекцию писем
          </button>
        </div>
      )}
    </div>
  );
}

/* 7. Real Playable 3x3 Sliding Winter Puzzle */
function WinterPuzzleActivity({ solved, onSolved }: { solved: boolean; onSolved: () => void }) {
  // Start with a guaranteed solvable 4-move shuffle so Nina enjoys solving it cleanly
  const SOLVED_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const [tiles, setTiles] = useState<number[]>(() => (solved ? SOLVED_ORDER : [0, 1, 2, 3, 4, 5, 8, 6, 7]));
  const [moves, setMoves] = useState(0);

  const isSolved = tiles.every((val, idx) => val === idx);

  const moveTile = (idx: number) => {
    const emptyIdx = tiles.indexOf(8);
    const r1 = Math.floor(idx / 3);
    const c1 = idx % 3;
    const r2 = Math.floor(emptyIdx / 3);
    const c2 = emptyIdx % 3;
    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

    winterAudio.playPageTurn();
    const next = [...tiles];
    [next[idx], next[emptyIdx]] = [next[emptyIdx], next[idx]];
    setTiles(next);
    setMoves((m) => m + 1);

    if (next.every((v, i) => v === i)) {
      winterAudio.playStarChime();
      onSolved();
    }
  };

  const shuffle = () => {
    let arr = [...SOLVED_ORDER];
    let empty = 8;
    for (let step = 0; step < 26; step++) {
      const r = Math.floor(empty / 3);
      const c = empty % 3;
      const neighbors: number[] = [];
      if (r > 0) neighbors.push(empty - 3);
      if (r < 2) neighbors.push(empty + 3);
      if (c > 0) neighbors.push(empty - 1);
      if (c < 2) neighbors.push(empty + 1);
      const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
      [arr[empty], arr[pick]] = [arr[pick], arr[empty]];
      empty = pick;
    }
    setTiles(arr);
    setMoves(0);
  };

  return (
    <div className="flex flex-col items-center text-center">
      <h3 className="font-display text-3xl text-[#fffaf2]">Зимняя мозаика деревни</h3>
      <p className="mt-1 text-sm text-[#cfc6b4]">
        Соберите картинку, передвигая фрагменты на пустое место. За победу откроется скрытая звезда!
      </p>

      <div className="mt-6 grid h-[300px] w-[300px] grid-cols-3 gap-1 rounded-xl border border-[#d8b778]/40 bg-[#070c17] p-2 sm:h-[340px] sm:w-[340px]">
        {tiles.map((tileId, idx) => {
          if (tileId === 8 && !isSolved) {
            return <div key={`empty-${idx}`} className="rounded bg-[#0d172a]" />;
          }
          const origRow = Math.floor(tileId / 3);
          const origCol = tileId % 3;
          return (
            <button
              key={`${tileId}-${idx}`}
              type="button"
              onClick={() => moveTile(idx)}
              aria-label={`Фрагмент ${tileId + 1}`}
              style={{
                backgroundImage: `url(${SCENE_IMAGES.village})`,
                backgroundSize: '300% 300%',
                backgroundPosition: `${origCol * 50}% ${origRow * 50}%`,
              }}
              className="rounded transition-transform hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#edd19a]"
            />
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
        <span className="text-xs text-[#c7beab] tabular-nums">Ходов: {moves}</span>
        <button
          type="button"
          onClick={shuffle}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#d8b778]/35 px-4 py-2 text-xs text-[#edd19a] hover:bg-white/5"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Перемешать
        </button>
      </div>

      {isSolved && (
        <p className="mt-4 animate-fade-rise font-handwriting text-2xl text-[#edd19a]">
          Замечательно! Мозаика собрана, а звезда терпения зажглась.
        </p>
      )}
    </div>
  );
}

/* 8. Star Collector Tracker */
function StarCollectorActivity({
  collected,
  onNavigate,
}: {
  collected: string[];
  onNavigate: (w: WorldId) => void;
}) {
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-3xl text-[#fffaf2]">Коллекция сияющих звёзд</h3>
          <p className="text-sm text-[#cfc6b4]">
            Соберите все 10 звёзд, спрятанных в разных мирах, чтобы открыть главный секретный подарок.
          </p>
        </div>
        <span className="font-display text-3xl text-[#edd19a] tabular-nums">{collected.length} / 10</span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {HIDDEN_STARS.map((star) => {
          const found = collected.includes(star.id);
          return (
            <button
              key={star.id}
              type="button"
              onClick={() => onNavigate(star.world)}
              className={`flex items-start gap-3 rounded-lg border p-4 text-left transition-colors ${
                found
                  ? 'border-[#d8b778]/50 bg-[#1a2840]'
                  : 'border-white/10 bg-[#0a1324] hover:border-[#d8b778]/40'
              }`}
            >
              <Star
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  found ? 'fill-[#edd19a] text-[#edd19a]' : 'text-[#6c7588]'
                }`}
              />
              <div>
                <p className="font-display text-lg text-[#fffaf2]">{star.label}</p>
                <p className="text-xs text-[#c7beab]">{found ? 'Звезда найдена!' : star.hint}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* 9. Miniature Winter Train */
function MiniatureTrainActivity() {
  const [fast, setFast] = useState(false);

  return (
    <div className="text-center">
      <h3 className="font-display text-3xl text-[#fffaf2]">Рождественский экспресс</h3>
      <p className="mt-1 text-sm text-[#cfc6b4]">Миниатюрный поезд, мчащийся мимо снежных мостов и огней дворца.</p>

      <div className="relative my-8 h-36 overflow-hidden rounded-xl border border-[#d8b778]/30 bg-gradient-to-b from-[#0d1c36] to-[#1a2e47]">
        {/* Distant hills */}
        <div className="absolute inset-x-0 bottom-6 h-12 rounded-t-[100%] bg-[#e8eef7]/15" />
        {/* Track */}
        <div className="absolute inset-x-0 bottom-6 h-1.5 bg-[#d8b778]/55" />

        <div
          className="absolute bottom-7 inline-flex items-end gap-1"
          style={{ animation: `trainMove ${fast ? '7s' : '16s'} linear infinite` }}
        >
          <svg viewBox="0 0 220 44" className="h-11 w-56">
            <rect x="4" y="18" width="46" height="18" rx="3" fill="#5c1726" stroke="#d8b778" strokeWidth="1" />
            <rect x="10" y="22" width="10" height="8" fill="#ffe194" />
            <rect x="26" y="22" width="10" height="8" fill="#ffe194" />
            <rect x="54" y="18" width="46" height="18" rx="3" fill="#17382b" stroke="#d8b778" strokeWidth="1" />
            <rect x="60" y="22" width="10" height="8" fill="#ffe194" />
            <rect x="76" y="22" width="10" height="8" fill="#ffe194" />
            <rect x="104" y="18" width="46" height="18" rx="3" fill="#5c1726" stroke="#d8b778" strokeWidth="1" />
            <rect x="110" y="22" width="10" height="8" fill="#ffe194" />
            <rect x="126" y="22" width="10" height="8" fill="#ffe194" />
            <path d="M156 36 V14 H180 V20 H202 L212 28 V36 Z" fill="#1e1718" stroke="#d8b778" strokeWidth="1" />
            <rect x="188" y="8" width="6" height="12" fill="#1e1718" />
            <circle cx="190" cy="4" r="3" fill="#fffaf0" opacity="0.6" />
            <circle cx="212" cy="29" r="3.5" fill="#ffdf8a" />
            {[16, 38, 66, 88, 116, 138, 168, 194].map((wx) => (
              <circle key={wx} cx={wx} cy="38" r="4.5" fill="#d8b778" stroke="#181211" strokeWidth="1.5" />
            ))}
          </svg>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => setFast((f) => !f)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#d8b778] px-5 py-2.5 text-sm font-medium text-[#16110c] hover:bg-[#edd19a]"
        >
          <TrainFront className="h-4 w-4" />
          {fast ? 'Перейти на спокойный ход' : 'Ускорить экспресс'}
        </button>
        <button
          type="button"
          onClick={() => winterAudio.playBell()}
          className="inline-flex items-center gap-2 rounded-lg border border-[#d8b778]/40 px-5 py-2.5 text-sm text-[#edd19a] hover:bg-white/5"
        >
          <Bell className="h-4 w-4" />
          Позвонить в колокольчик
        </button>
      </div>
    </div>
  );
}

/* 10. Magical Music Box */
function MusicBoxActivity() {
  const [melody, setMelody] = useState<MelodyId>(winterAudio.getMelody());
  const [playing, setPlaying] = useState(winterAudio.isMusicPlaying());

  const toggle = () => {
    const next = winterAudio.toggleMusic();
    setPlaying(next);
  };

  return (
    <div className="flex flex-col items-center text-center">
      <div className={`flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#d8b778]/50 bg-[#281519] shadow-2xl ${playing ? 'animate-spin' : ''}`} style={{ animationDuration: '9s' }}>
        <Music className="h-11 w-11 text-[#edd19a]" />
      </div>
      <h3 className="font-display mt-5 text-3xl text-[#fffaf2]">Волшебная музыкальная шкатулка</h3>
      <p className="mt-2 max-w-md text-sm text-[#cfc6b4]">Выберите зимнюю мелодию и заведите ключик шкатулки.</p>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {MELODY_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => {
              setMelody(opt.id);
              winterAudio.setMelody(opt.id);
              setPlaying(winterAudio.toggleMusic(true));
            }}
            className={`rounded-lg border px-4 py-2 text-xs ${
              melody === opt.id ? 'border-[#edd19a] bg-[#d8b778]/15 text-[#fffaf2]' : 'border-white/15 text-[#c7beab]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={toggle}
        className="mt-6 rounded-lg bg-[#d8b778] px-7 py-2.5 text-sm font-medium text-[#16110c] hover:bg-[#edd19a]"
      >
        {playing ? 'Остановить шкатулку' : 'Завести шкатулку'}
      </button>
    </div>
  );
}
