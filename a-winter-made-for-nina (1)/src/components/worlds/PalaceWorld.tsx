import { useState } from 'react';
import { BookOpen, Clock, Flame, Gift, KeyRound, Music, Send, Sparkles } from 'lucide-react';
import { MELODY_OPTIONS, type MelodyId, winterAudio } from '../../audio/winterAudio';
import { SECRET_LIBRARY_BOOKS } from '../../data/gardenAndCalendarData';
import type { SavedChocolateBox, SavedLantern } from '../../hooks/useWinterProgress';
import { type PalaceRoomId, SCENE_IMAGES, type WorldId } from '../../types/world';
import { ChocolateMaker } from '../activities/ChocolateMaker';
import { HiddenStarButton } from '../HiddenStarButton';
import { SnowfallCanvas } from '../SnowfallCanvas';

const ROOM_TABS: { id: PalaceRoomId; label: string }[] = [
  { id: 'grand-hall', label: 'Большой зал' },
  { id: 'living-room', label: 'Гостиная' },
  { id: 'chocolate-room', label: 'Шоколадная' },
  { id: 'music-room', label: 'Музыкальная' },
  { id: 'library', label: 'Библиотека' },
  { id: 'gift-room', label: 'Подарки' },
  { id: 'balcony', label: 'Балкон желаний' },
];

const PIANO_KEYS = [
  { note: 'До', freq: 261.63 },
  { note: 'Ре', freq: 293.66 },
  { note: 'Ми', freq: 329.63 },
  { note: 'Фа', freq: 349.23 },
  { note: 'Соль', freq: 392.0 },
  { note: 'Ля', freq: 440.0 },
  { note: 'Си', freq: 493.88 },
  { note: 'До+', freq: 523.25 },
  { note: 'Ре+', freq: 587.33 },
  { note: 'Ми+', freq: 659.25 },
];

interface PalaceWorldProps {
  onNavigate: (world: WorldId) => void;
  collectedStars: string[];
  onCollectStar: (id: string, label: string) => void;
  foundKey: boolean;
  onFoundKey: () => void;
  foundSecretGarden: boolean;
  onFoundSecretGarden: () => void;
  savedChocolateBox: SavedChocolateBox | null;
  onSaveChocolateBox: (box: SavedChocolateBox) => void;
  lanterns: SavedLantern[];
  onAddLantern: (wish: string) => void;
}

export function PalaceWorld({
  onNavigate,
  collectedStars,
  onCollectStar,
  foundKey,
  onFoundKey,
  foundSecretGarden,
  onFoundSecretGarden,
  savedChocolateBox,
  onSaveChocolateBox,
  lanterns,
  onAddLantern,
}: PalaceWorldProps) {
  const [room, setRoom] = useState<PalaceRoomId>('grand-hall');
  const [treeGlow, setTreeGlow] = useState(true);
  const [clockMessage, setClockMessage] = useState<string | null>(null);
  const [kittenAwake, setKittenAwake] = useState(false);
  const [fireAudio, setFireAudio] = useState(false);
  const [floatingNotes, setFloatingNotes] = useState<number[]>([]);
  const [selectedBook, setSelectedBook] = useState<(typeof SECRET_LIBRARY_BOOKS)[number] | null>(null);
  const [secretDoorOpen, setSecretDoorOpen] = useState(foundSecretGarden);
  const [ladderShift, setLadderShift] = useState(1);
  const [wishText, setWishText] = useState('');
  const [flyingLanterns, setFlyingLanterns] = useState<number[]>([]);
  const [activeMelody, setActiveMelody] = useState<MelodyId>(winterAudio.getMelody());

  const playKey = (freq: number) => {
    winterAudio.playPianoNote(freq, 'triangle', 0.2, 1.5);
    const id = Date.now() + Math.random();
    setFloatingNotes((prev) => [...prev.slice(-8), id]);
    window.setTimeout(() => {
      setFloatingNotes((prev) => prev.filter((n) => n !== id));
    }, 2800);
  };

  const launchLantern = () => {
    const clean = wishText.trim();
    if (!clean) return;
    winterAudio.playStarChime();
    onAddLantern(clean);
    setWishText('');
    const id = Date.now();
    setFlyingLanterns((prev) => [...prev, id]);
    window.setTimeout(() => {
      setFlyingLanterns((prev) => prev.filter((l) => l !== id));
    }, 7000);
  };

  const handleSecretDoor = () => {
    winterAudio.playGiftOpen();
    setSecretDoorOpen(true);
    onFoundSecretGarden();
  };

  return (
    <div className="min-h-screen bg-[#080f1d] pb-20 pt-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-6 border-b border-[#d8b778]/20 pb-5">
          <p className="text-xs tracking-[0.2em] text-[#d8b778]">Мир второй</p>
          <h1 className="font-display mt-1 text-4xl font-medium text-[#fffaf2] sm:text-5xl">
            Рождественский дворец
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#cfc6b4]">
            Семь соединённых залов — от величественного Большого зала и камина со спящим котёнком до Тайной библиотеки и Балкона желаний.
          </p>
        </div>

        {/* Clean Room Navigation Tabs */}
        <div className="mb-8 flex flex-wrap gap-1.5 border-b border-white/10 pb-3">
          {ROOM_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                winterAudio.playPageTurn();
                setRoom(tab.id);
              }}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap sm:text-sm ${
                room === tab.id
                  ? 'bg-[#d8b778] text-[#16110c]'
                  : 'text-[#d4cab7] hover:bg-white/5 hover:text-[#fffaf2]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ROOM A: GRAND HALL */}
        {room === 'grand-hall' && (
          <div className="space-y-6 animate-fade-rise">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#d8b778]/25 bg-[#0c1629] shadow-2xl">
              <img
                src={SCENE_IMAGES.palace}
                alt="Большой зал рождественского дворца с огромной ёлкой, мраморной лестницей, люстрами и часами"
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover transition-all duration-700 ${
                  treeGlow ? 'brightness-110' : 'brightness-75'
                }`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080f1d]/75 via-transparent to-transparent" />
              <SnowfallCanvas density={36} speed={0.5} sparkle={treeGlow} />

              <HiddenStarButton
                id="star-hall"
                label="Звезда зала"
                collected={collectedStars.includes('star-hall')}
                onCollect={onCollectStar}
                className="absolute left-[22%] top-[28%] z-10"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6">
                <div>
                  <h2 className="font-display text-3xl text-[#fffaf2]">Большой зал дворца</h2>
                  <p className="mt-1 max-w-xl text-sm text-[#e4dac6]">
                    Высокая ель в золотых лентах, мраморная лестница, хрустальные люстры и старинные астрономические часы.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      winterAudio.playBell();
                      setTreeGlow((g) => !g);
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#d8b778]/50 bg-[#080f1d]/80 px-4 py-2 text-xs text-[#edd19a] hover:bg-[#d8b778] hover:text-[#16110c]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {treeGlow ? 'Приглушить огни ёлки' : 'Зажечь огни ёлки'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      winterAudio.playBell();
                      setClockMessage('Волшебные часы пробили: пора беречь тепло, улыбаться чаще и ждать добрых перемен в 2027 году.');
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#d8b778] px-4 py-2 text-xs font-medium text-[#16110c] hover:bg-[#edd19a]"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    Послушать бой часов
                  </button>
                </div>
              </div>
            </div>

            {clockMessage && (
              <div className="animate-fade-rise rounded-xl border border-[#d8b778]/30 bg-[#0f1a2f] px-6 py-4 text-center font-handwriting text-2xl text-[#edd19a]">
                {clockMessage}
              </div>
            )}
          </div>
        )}

        {/* ROOM B: COZY LIVING ROOM */}
        {room === 'living-room' && (
          <div className="relative animate-fade-rise overflow-hidden rounded-xl border border-[#d8b778]/25 bg-gradient-to-b from-[#1f1314] via-[#191112] to-[#0f0b0e] p-6 sm:p-10">
            <HiddenStarButton
              id="star-hearth"
              label="Звезда камина"
              collected={collectedStars.includes('star-hearth')}
              onCollect={onCollectStar}
              className="absolute right-8 top-8 z-10"
            />
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
              <div className="relative flex flex-col items-center">
                {/* Custom SVG Fireplace & Sleeping Kitten */}
                <svg viewBox="0 0 420 300" className="w-full max-w-lg drop-shadow-2xl">
                  {/* Window behind with snow */}
                  <rect x="280" y="18" width="112" height="128" rx="6" fill="#0d1b36" stroke="#8a6d43" strokeWidth="4" />
                  <line x1="336" y1="18" x2="336" y2="146" stroke="#8a6d43" strokeWidth="3" />
                  <line x1="280" y1="82" x2="392" y2="82" stroke="#8a6d43" strokeWidth="3" />
                  <circle cx="304" cy="44" r="2" fill="#ffffff" opacity="0.8" />
                  <circle cx="364" cy="60" r="2.2" fill="#ffffff" opacity="0.7" />
                  <circle cx="318" cy="110" r="1.8" fill="#ffffff" opacity="0.65" />

                  {/* Fireplace Mantel */}
                  <rect x="28" y="64" width="218" height="18" rx="3" fill="#4f3327" stroke="#b68e46" strokeWidth="1" />
                  <rect x="44" y="82" width="186" height="162" fill="#35201a" />
                  {/* Stockings */}
                  <path d="M72 82 V118 Q72 128 84 128 Q94 128 94 118 V112 L84 112 V82 Z" fill="#7d2236" stroke="#f2e7d5" strokeWidth="1.2" />
                  <path d="M126 82 V116 Q126 126 138 126 Q148 126 148 116 V110 L138 110 V82 Z" fill="#1b4332" stroke="#f2e7d5" strokeWidth="1.2" />
                  <path d="M182 82 V118 Q182 128 194 128 Q204 128 204 118 V112 L194 112 V82 Z" fill="#7d2236" stroke="#d8b778" strokeWidth="1.2" />
                  {/* Candles on mantel */}
                  <rect x="54" y="44" width="10" height="20" fill="#fbf2df" />
                  <ellipse cx="59" cy="39" rx="3.5" ry="6" fill="#ffcf70" className="animate-flame" />
                  <rect x="210" y="40" width="10" height="24" fill="#fbf2df" />
                  <ellipse cx="215" cy="35" rx="3.5" ry="6" fill="#ffcf70" className="animate-flame" />

                  {/* Firebox & flames */}
                  <rect x="74" y="138" width="126" height="106" rx="48" fill="#170c0b" />
                  <ellipse cx="137" cy="212" rx="46" ry="22" fill="#d97228" opacity="0.35" className="animate-flame" />
                  <path d="M110 226 Q104 186 126 168 Q128 196 139 156 Q156 184 152 212 Q162 192 166 226 Z" fill="#e9842c" className="animate-flame" />
                  <path d="M122 226 Q124 196 139 178 Q152 198 150 226 Z" fill="#ffcf6b" className="animate-flame" />
                  <rect x="94" y="220" width="86" height="12" rx="5" fill="#462619" />

                  {/* Warm Rug */}
                  <ellipse cx="236" cy="264" rx="158" ry="24" fill="#5c1726" stroke="#d8b778" strokeWidth="1.4" />
                  <ellipse cx="236" cy="264" rx="134" ry="16" fill="#44101c" />

                  {/* Velvet Sofa Corner */}
                  <rect x="274" y="182" width="122" height="58" rx="14" fill="#193a2e" stroke="#b68e46" strokeWidth="1" />
                  <rect x="284" y="198" width="32" height="28" rx="7" fill="#d4a5a8" />
                </svg>

                {/* Interactive Sleeping Kitten */}
                <button
                  type="button"
                  onClick={() => {
                    const next = !kittenAwake;
                    setKittenAwake(next);
                    winterAudio.playPurr();
                  }}
                  className="group mt-[-46px] flex flex-col items-center rounded-xl px-4 py-2 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b778]"
                >
                  <svg viewBox="0 0 120 74" className="h-16 w-28">
                    <ellipse cx="58" cy="48" rx="34" ry="19" fill="#d9a577" />
                    <path d="M88 50 Q112 44 102 62 Q92 66 80 58" stroke="#c99363" strokeWidth="7" fill="none" strokeLinecap="round" />
                    <circle cx="34" cy="34" r="17" fill="#e2b386" />
                    <polygon points="20,24 22,8 34,20" fill="#d9a577" />
                    <polygon points="34,20 46,8 48,24" fill="#d9a577" />
                    {kittenAwake ? (
                      <>
                        <circle cx="28" cy="33" r="2.6" fill="#1e2a24" />
                        <circle cx="40" cy="33" r="2.6" fill="#1e2a24" />
                        <circle cx="27" cy="32" r="0.9" fill="#fff" />
                        <circle cx="39" cy="32" r="0.9" fill="#fff" />
                      </>
                    ) : (
                      <>
                        <path d="M24 34 Q28 38 32 34" stroke="#2f211c" strokeWidth="1.8" fill="none" />
                        <path d="M36 34 Q40 38 44 34" stroke="#2f211c" strokeWidth="1.8" fill="none" />
                      </>
                    )}
                    <polygon points="32,37 36,37 34,40" fill="#c97d82" />
                    <path d="M22 44 Q34 50 48 44" stroke="#7d2236" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                  <span className="text-xs text-[#edd19a]">
                    {kittenAwake ? 'Котёнок проснулся и тихо мурлычет' : 'Нажмите на спящего котёнка у камина'}
                  </span>
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-xs tracking-[0.18em] text-[#d8b778]">Зал B</p>
                <h2 className="font-display text-4xl text-[#fffaf2]">Уютная гостиная</h2>
                <p className="text-sm leading-relaxed text-[#dfd5c4]">
                  Здесь трещит тёплый огонь, на каминной полке ждут рождественские носки, а мягкий плед на диване так и приглашает устроиться поудобнее с книгой. За высоким окном тихо идёт снег.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setFireAudio(winterAudio.toggleFireplace())}
                    className={`inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm transition-colors ${
                      fireAudio
                        ? 'border-[#edd19a] bg-[#7d2236] text-[#fffaf2]'
                        : 'border-[#d8b778]/35 text-[#edd19a] hover:bg-white/5'
                    }`}
                  >
                    <Flame className="h-4 w-4" />
                    {fireAudio ? 'Выключить треск камина' : 'Включить звук камина'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ROOM C: CHOCOLATE ROOM */}
        {room === 'chocolate-room' && (
          <div className="animate-fade-rise rounded-xl border border-[#d8b778]/25 bg-gradient-to-b from-[#241511] to-[#130b09] p-6 sm:p-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#d8b778]/20 pb-5">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#d8b778]">Зал C</p>
                <h2 className="font-display text-4xl text-[#fffaf2]">Шоколадная комната</h2>
                <p className="mt-1 text-sm text-[#d4c4b6]">
                  Тёплые фонтаны, аромат какао, плавающие маршмеллоу и ваша личная кондитерская коробка.
                </p>
              </div>
              {/* Animated Hot Chocolate Cup & Marshmallows */}
              <svg viewBox="0 0 110 74" className="h-16 w-24">
                <path d="M22 26 H78 L72 60 Q70 68 50 68 Q30 68 28 60 Z" fill="#fbf2e2" stroke="#d8b778" strokeWidth="1.5" />
                <path d="M77 32 Q94 32 94 46 Q94 56 75 56" fill="none" stroke="#fbf2e2" strokeWidth="5" />
                <ellipse cx="50" cy="27" rx="28" ry="6" fill="#4f2918" />
                <rect x="34" y="21" width="9" height="7" rx="2" fill="#fffaf3" className="animate-float-slow" />
                <rect x="49" y="20" width="9" height="7" rx="2" fill="#fffaf3" className="animate-float-slow" />
                <rect x="61" y="22" width="8" height="6" rx="2" fill="#fffaf3" className="animate-float-slow" />
              </svg>
            </div>
            <ChocolateMaker savedBox={savedChocolateBox} onSave={onSaveChocolateBox} />
          </div>
        )}

        {/* ROOM D: MUSIC ROOM */}
        {room === 'music-room' && (
          <div className="relative animate-fade-rise overflow-hidden rounded-xl border border-[#d8b778]/25 bg-gradient-to-b from-[#131d36] to-[#0a1020] p-6 sm:p-10">
            {/* Floating musical notes */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-24 flex justify-center gap-6">
              {floatingNotes.map((id, i) => (
                <span
                  key={id}
                  className="animate-note-float font-display text-3xl text-[#edd19a]"
                  style={{ transform: `translateX(${(i - 2) * 28}px)` }}
                >
                  ♪
                </span>
              ))}
            </div>

            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#d8b778]">Зал D</p>
                <h2 className="font-display text-4xl text-[#fffaf2]">Музыкальная комната</h2>
                <p className="mt-1 text-sm text-[#cfc6b4]">
                  Сыграйте несколько нот на рояле или выберите готовую зимнюю мелодию.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {MELODY_OPTIONS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setActiveMelody(m.id);
                      winterAudio.setMelody(m.id);
                      winterAudio.toggleMusic(true);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs ${
                      activeMelody === m.id
                        ? 'border-[#edd19a] bg-[#d8b778] font-medium text-[#16110c]'
                        : 'border-[#d8b778]/30 text-[#edd19a] hover:bg-white/5'
                    }`}
                  >
                    <Music className="h-3.5 w-3.5" />
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Grand Piano Keyboard */}
            <div className="mx-auto max-w-3xl overflow-x-auto rounded-xl border border-[#d8b778]/35 bg-[#1b1210] p-5 shadow-2xl">
              <div className="mb-3 flex items-center justify-between text-xs text-[#c7beab]">
                <span className="font-display text-lg text-[#edd19a]">Рояль дворца</span>
                <span>Нажимайте на клавиши</span>
              </div>
              <div className="flex min-w-[520px] gap-1.5">
                {PIANO_KEYS.map((k) => (
                  <button
                    key={k.note}
                    type="button"
                    onClick={() => playKey(k.freq)}
                    className="flex h-36 flex-1 flex-col items-center justify-end rounded-b-lg border border-[#d8b778]/35 bg-gradient-to-b from-[#fffaf0] to-[#dfd3be] pb-3 text-xs font-medium text-[#2c211c] shadow-md transition-transform active:translate-y-1 active:from-[#f0e0bf]"
                  >
                    <span>{k.note}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ROOM E: SECRET LIBRARY */}
        {room === 'library' && (
          <div className="relative animate-fade-rise rounded-xl border border-[#d8b778]/25 bg-gradient-to-b from-[#171c29] to-[#0b101b] p-6 sm:p-10">
            <HiddenStarButton
              id="star-library"
              label="Звезда библиотеки"
              collected={collectedStars.includes('star-library')}
              onCollect={onCollectStar}
              className="absolute right-6 top-6 z-10"
            />
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#d8b778]">Зал E</p>
                <h2 className="font-display text-4xl text-[#fffaf2]">Тайная библиотека</h2>
                <p className="mt-1 text-sm text-[#cfc6b4]">
                  Старые полки с секретными записками и подвижной лестницей. За одним из томов скрывается потайная дверца.
                </p>
              </div>
              <div className="flex gap-2">
                {[0, 1, 2].map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setLadderShift(pos)}
                    className={`rounded-lg border px-3 py-1.5 text-xs ${
                      ladderShift === pos ? 'border-[#edd19a] text-[#edd19a]' : 'border-white/15 text-[#b5ad9c]'
                    }`}
                  >
                    Лестница {pos + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Bookshelf */}
            <div className="relative overflow-hidden rounded-xl border border-[#d8b778]/25 bg-[#201614] p-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {SECRET_LIBRARY_BOOKS.map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => {
                      winterAudio.playPageTurn();
                      setSelectedBook(book);
                    }}
                    style={{ backgroundColor: book.color }}
                    className="group flex h-44 flex-col justify-between rounded-md border border-[#d8b778]/40 p-4 text-left shadow-xl transition-transform hover:-translate-y-2"
                  >
                    <BookOpen className="h-4 w-4 text-[#edd19a]/80" />
                    <span className="font-display text-lg leading-tight text-[#fffaf2]">{book.title}</span>
                    <span className="h-px w-full bg-[#d8b778]/40" />
                  </button>
                ))}
              </div>

              {/* Moving Ladder indicator */}
              <div
                aria-hidden="true"
                className="pointer-events-none mt-4 h-1.5 rounded-full bg-[#b68e46]/35"
              >
                <div
                  className="h-full w-1/3 rounded-full bg-[#edd19a] transition-transform duration-500"
                  style={{ transform: `translateX(${ladderShift * 100}%)` }}
                />
              </div>

              {selectedBook && (
                <div className="mt-6 animate-paper-reveal rounded-xl border border-[#d8b778]/30 bg-[#fbf5ea] p-6 text-[#2a1f1d]">
                  <p className="text-xs text-[#7d2236]">{selectedBook.title}</p>
                  <p className="mt-2 font-handwriting text-2xl leading-relaxed">{selectedBook.note}</p>
                </div>
              )}

              {/* Secret Passage Behind Bookshelf */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#d8b778]/20 pt-6">
                <div>
                  <h3 className="font-display text-2xl text-[#edd19a]">Потайная панель за шкафом</h3>
                  <p className="text-xs text-[#c7beab]">
                    Кажется, на стене чуть дрожит тёплый свет...
                  </p>
                </div>
                {!secretDoorOpen ? (
                  <button
                    type="button"
                    onClick={handleSecretDoor}
                    className="rounded-lg bg-[#d8b778] px-5 py-2.5 text-sm font-medium text-[#16110c] hover:bg-[#edd19a]"
                  >
                    Приоткрыть потайную дверь
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm text-[#e4dac6]">Вы открыли скрытый зелёный альков!</span>
                    {!foundKey ? (
                      <button
                        type="button"
                        onClick={() => {
                          winterAudio.playStarChime();
                          onFoundKey();
                        }}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#edd19a] px-4 py-2 text-sm font-medium text-[#16110c] hover:bg-white"
                      >
                        <KeyRound className="h-4 w-4" />
                        Взять сияющий ключ
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm text-[#edd19a]">
                        <KeyRound className="h-4 w-4" />
                        Сияющий ключ у вас
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ROOM F: GIFT ROOM */}
        {room === 'gift-room' && (
          <div className="animate-fade-rise overflow-hidden rounded-xl border border-[#d8b778]/25 bg-[#120d16]">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-2">
              <img
                src={SCENE_IMAGES.presents}
                alt="Роскошный зал подарков у камина"
                referrerPolicy="no-referrer"
                className="h-72 w-full object-cover lg:h-full"
              />
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p className="text-xs tracking-[0.18em] text-[#d8b778]">Зал F</p>
                <h2 className="font-display mt-2 text-4xl text-[#fffaf2]">Комната подарков</h2>
                <p className="mt-4 text-sm leading-relaxed text-[#dfd5c4]">
                  Из дворца дверь ведёт прямо в Комнату сотни подарков — там собраны бордовые, золотые и кремовые коробки с письмами, стихами, иллюстрациями и секретными сюрпризами.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('presents')}
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-lg bg-[#d8b778] px-6 py-3 text-sm font-medium text-[#16110c] hover:bg-[#edd19a]"
                >
                  <Gift className="h-4 w-4" />
                  Открыть все подарки
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ROOM G: BALCONY OF WISHES */}
        {room === 'balcony' && (
          <div className="relative animate-fade-rise overflow-hidden rounded-xl border border-[#d8b778]/25 bg-[#080f1d] shadow-2xl">
            <div className="relative min-h-[460px] p-6 sm:p-10">
              <img
                src={SCENE_IMAGES.observatory}
                alt="Балкон желаний с видом на зимний город и звёздное небо"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover opacity-55"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080f1d] via-[#080f1d]/45 to-[#080f1d]/30" />
              <SnowfallCanvas density={50} speed={0.6} sparkle />

              {/* Rising Paper Lanterns */}
              {flyingLanterns.map((id, idx) => (
                <div
                  key={id}
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-12 z-20"
                  style={{ left: `${22 + ((idx * 19) % 58)}%`, animation: 'floatLantern 6.8s ease-out forwards' }}
                >
                  <svg viewBox="0 0 36 48" className="h-14 w-10 drop-shadow-[0_0_16px_rgba(255,209,120,0.9)]">
                    <rect x="6" y="4" width="24" height="32" rx="10" fill="#f7cf7d" stroke="#fff3d1" strokeWidth="1" />
                    <ellipse cx="18" cy="24" rx="6" ry="8" fill="#fff7dd" />
                  </svg>
                </div>
              ))}

              <div className="relative z-10 flex min-h-[380px] max-w-xl flex-col justify-end">
                <p className="text-xs tracking-[0.18em] text-[#edd19a]">Зал G</p>
                <h2 className="font-display mt-1 text-4xl text-[#fffaf2]">Балкон желаний</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#e5dccb]">
                  Напишите одно желание на 2027 год и отпустите светящийся фонарик в ночное небо над деревней.
                </p>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    value={wishText}
                    onChange={(e) => setWishText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && launchLantern()}
                    placeholder="Например: поехать к морю и быть счастливой"
                    className="flex-1 rounded-lg border border-[#d8b778]/40 bg-[#0b1324]/85 px-4 py-3 text-sm text-[#fffaf2] placeholder:text-[#9ea3b0] focus:border-[#edd19a] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={launchLantern}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#d8b778] px-5 py-3 text-sm font-medium text-[#16110c] hover:bg-[#edd19a] whitespace-nowrap"
                  >
                    <Send className="h-4 w-4" />
                    Запустить фонарик
                  </button>
                </div>

                {lanterns.length > 0 && (
                  <p className="mt-4 text-xs text-[#dfd5c2]">
                    Запущено фонариков: <span className="tabular-nums text-[#edd19a]">{lanterns.length}</span> · Последнее: «{lanterns[0].wish}»
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
