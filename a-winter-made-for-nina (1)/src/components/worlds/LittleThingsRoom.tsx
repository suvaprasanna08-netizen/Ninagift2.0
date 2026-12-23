import { useState } from 'react';
import { winterAudio } from '../../audio/winterAudio';
import { RABBIT_COMPLIMENTS } from '../../data/gardenAndCalendarData';
import { HiddenStarButton } from '../HiddenStarButton';
import { SnowfallCanvas } from '../SnowfallCanvas';

interface LittleThingsRoomProps {
  collectedStars: string[];
  onCollectStar: (id: string, label: string) => void;
}

export function LittleThingsRoom({ collectedStars, onCollectStar }: LittleThingsRoomProps) {
  const [bearWaving, setBearWaving] = useState(false);
  const [penguinSliding, setPenguinSliding] = useState(false);
  const [kittenAwake, setKittenAwake] = useState(false);
  const [houseOpen, setHouseOpen] = useState(false);
  const [treeLit, setTreeLit] = useState(true);
  const [complimentIdx, setComplimentIdx] = useState(-1);
  const [birdChirped, setBirdChirped] = useState(false);
  const [snowmanHop, setSnowmanHop] = useState(false);
  const [message, setMessage] = useState('Нажмите на любого жителя комнаты, чтобы увидеть маленькое чудо.');
  const [hearts, setHearts] = useState<number[]>([]);

  const spawnHeart = () => {
    const id = Date.now() + Math.random();
    setHearts((prev) => [...prev.slice(-6), id]);
    window.setTimeout(() => setHearts((prev) => prev.filter((h) => h !== id)), 2600);
  };

  return (
    <div className="min-h-screen bg-[#0a1324] pb-20 pt-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-8 border-b border-[#d8b778]/20 pb-5">
          <p className="text-xs tracking-[0.2em] text-[#d4a5a8]">Мир третий</p>
          <h1 className="font-display mt-1 text-4xl font-medium text-[#fffaf2] sm:text-5xl">
            Комната маленьких чудес
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#cfc6b4]">
            Самый уютный уголок всей вселенной. Каждый персонаж здесь нарисован вручную и умеет делать что-то своё.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-[#d8b778]/25 bg-gradient-to-b from-[#162238] via-[#1d2b44] to-[#233247] p-6 sm:p-10">
          <SnowfallCanvas density={38} speed={0.5} sparkle={treeLit} />

          {/* Floating Snow Hearts */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-20 flex justify-center gap-6">
            {hearts.map((id, i) => (
              <svg
                key={id}
                viewBox="0 0 24 24"
                className="h-5 w-5 animate-note-float text-[#f0cad1]"
                style={{ transform: `translateX(${(i - 2) * 32}px)` }}
              >
                <path
                  d="M12 21s-7-4.5-9.2-9.1C1.3 8.8 3.2 5.5 6.8 5.5c2 0 3.7 1.1 5.2 2.8 1.5-1.7 3.2-2.8 5.2-2.8 3.6 0 5.5 3.3 4 6.4C19 16.5 12 21 12 21z"
                  fill="currentColor"
                />
              </svg>
            ))}
          </div>

          <HiddenStarButton
            id="star-little"
            label="Звезда мелочей"
            collected={collectedStars.includes('star-little')}
            onCollect={onCollectStar}
            className="absolute right-5 top-5 z-20"
          />

          <div className="relative z-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {/* 1. Teddy Bear */}
            <button
              type="button"
              onClick={() => {
                winterAudio.playBell();
                setBearWaving(true);
                spawnHeart();
                setMessage('Медвежонок машет тебе лапой и желает самых тёплых объятий этой зимой!');
                window.setTimeout(() => setBearWaving(false), 950);
              }}
              className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0d1629]/65 p-5 transition-colors hover:border-[#d8b778]/50"
            >
              <svg viewBox="0 0 110 110" className="h-24 w-24">
                <circle cx="34" cy="28" r="12" fill="#9c6c49" />
                <circle cx="76" cy="28" r="12" fill="#9c6c49" />
                <circle cx="34" cy="28" r="6" fill="#c79b77" />
                <circle cx="76" cy="28" r="6" fill="#c79b77" />
                <ellipse cx="55" cy="74" rx="26" ry="24" fill="#9c6c49" />
                <ellipse cx="55" cy="76" rx="14" ry="13" fill="#c9a17f" />
                <circle cx="55" cy="42" r="21" fill="#a87550" />
                <ellipse cx="55" cy="48" rx="9" ry="7" fill="#d9b796" />
                <circle cx="47" cy="39" r="2.2" fill="#1e1613" />
                <circle cx="63" cy="39" r="2.2" fill="#1e1613" />
                <ellipse cx="55" cy="45" rx="3" ry="2.2" fill="#2e1d16" />
                {/* Scarf */}
                <path d="M38 59 Q55 66 72 59" stroke="#7d2236" strokeWidth="7" fill="none" strokeLinecap="round" />
                {/* Waving Arm */}
                <g className={bearWaving ? 'animate-wave' : ''}>
                  <ellipse cx="83" cy="68" rx="8" ry="16" transform="rotate(-35 83 68)" fill="#a87550" />
                </g>
                <ellipse cx="28" cy="72" rx="8" ry="15" transform="rotate(28 28 72)" fill="#a87550" />
              </svg>
              <span className="mt-2 font-display text-lg text-[#fffaf2]">Медвежонок</span>
              <span className="text-[11px] text-[#c7beab]">Помашет лапой</span>
            </button>

            {/* 2. Tiny Penguin */}
            <button
              type="button"
              onClick={() => {
                winterAudio.playStarChime();
                setPenguinSliding(true);
                spawnHeart();
                setMessage('Пингвинёнок разогнался и весело скользит по блестящему снегу!');
                window.setTimeout(() => setPenguinSliding(false), 2100);
              }}
              className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0d1629]/65 p-5 transition-colors hover:border-[#d8b778]/50"
            >
              <svg viewBox="0 0 110 110" className={`h-24 w-24 ${penguinSliding ? 'animate-slide-penguin' : ''}`}>
                <ellipse cx="55" cy="66" rx="25" ry="30" fill="#1f2d42" />
                <ellipse cx="55" cy="68" rx="16" ry="22" fill="#f7f9fc" />
                <circle cx="47" cy="48" r="2.6" fill="#101824" />
                <circle cx="63" cy="48" r="2.6" fill="#101824" />
                <polygon points="50,53 60,53 55,61" fill="#e58e42" />
                <path d="M35 58 Q55 67 75 58" stroke="#d4a5a8" strokeWidth="6" fill="none" strokeLinecap="round" />
                <ellipse cx="44" cy="96" rx="8" ry="4" fill="#e58e42" />
                <ellipse cx="66" cy="96" rx="8" ry="4" fill="#e58e42" />
              </svg>
              <span className="mt-2 font-display text-lg text-[#fffaf2]">Пингвинёнок</span>
              <span className="text-[11px] text-[#c7beab]">Прокатится по снегу</span>
            </button>

            {/* 3. Sleeping Kitten */}
            <button
              type="button"
              onClick={() => {
                setKittenAwake((a) => !a);
                winterAudio.playPurr();
                spawnHeart();
                setMessage(
                  !kittenAwake
                    ? 'Котёнок открыл глазки, потянулся и тихо замурлыкал.'
                    : 'Котёнок снова свернулся клубочком на тёплой подушке.'
                );
              }}
              className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0d1629]/65 p-5 transition-colors hover:border-[#d8b778]/50"
            >
              <svg viewBox="0 0 110 110" className="h-24 w-24">
                <ellipse cx="55" cy="70" rx="34" ry="18" fill="#5c1726" opacity="0.7" />
                <ellipse cx="56" cy="64" rx="26" ry="17" fill="#dfab7e" />
                <circle cx="42" cy="48" r="16" fill="#e8ba90" />
                <polygon points="30,38 30,22 42,34" fill="#dfab7e" />
                <polygon points="44,34 55,22 56,38" fill="#dfab7e" />
                {kittenAwake ? (
                  <>
                    <circle cx="36" cy="47" r="2.4" fill="#1b2b22" />
                    <circle cx="48" cy="47" r="2.4" fill="#1b2b22" />
                  </>
                ) : (
                  <>
                    <path d="M32 48 Q36 52 40 48" stroke="#2c1d18" strokeWidth="1.8" fill="none" />
                    <path d="M44 48 Q48 52 52 48" stroke="#2c1d18" strokeWidth="1.8" fill="none" />
                  </>
                )}
                <polygon points="40,51 44,51 42,54" fill="#c97d82" />
              </svg>
              <span className="mt-2 font-display text-lg text-[#fffaf2]">Котёнок</span>
              <span className="text-[11px] text-[#c7beab]">{kittenAwake ? 'Уже проснулся' : 'Разбудить ласково'}</span>
            </button>

            {/* 4. Rabbit with Hidden Compliment */}
            <button
              type="button"
              onClick={() => {
                const next = (complimentIdx + 1) % RABBIT_COMPLIMENTS.length;
                setComplimentIdx(next);
                winterAudio.playBell();
                spawnHeart();
                setMessage(`Зайчик шепчет комплимент: «${RABBIT_COMPLIMENTS[next]}»`);
              }}
              className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0d1629]/65 p-5 transition-colors hover:border-[#d8b778]/50"
            >
              <svg viewBox="0 0 110 110" className="h-24 w-24">
                <ellipse cx="45" cy="24" rx="6" ry="18" transform="rotate(-10 45 24)" fill="#f3ede4" />
                <ellipse cx="64" cy="24" rx="6" ry="18" transform="rotate(10 64 24)" fill="#e7ccd0" />
                <ellipse cx="55" cy="74" rx="22" ry="20" fill="#f3ede4" />
                <circle cx="55" cy="48" r="18" fill="#fbf7f1" />
                <circle cx="48" cy="46" r="2.2" fill="#231a18" />
                <circle cx="62" cy="46" r="2.2" fill="#231a18" />
                <circle cx="55" cy="51" r="2.4" fill="#d48c95" />
                <path d="M40 62 Q55 69 70 62" stroke="#b8b3d1" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
              <span className="mt-2 font-display text-lg text-[#fffaf2]">Зайчик в шарфе</span>
              <span className="text-[11px] text-[#c7beab]">Подарит комплимент</span>
            </button>

            {/* 5. Miniature House */}
            <button
              type="button"
              onClick={() => {
                winterAudio.playGiftOpen();
                setHouseOpen((o) => !o);
                setMessage(
                  !houseOpen
                    ? 'В маленьком домике зажглись окна — там пекут имбирное печенье и ждут хороших новостей!'
                    : 'Окошко домика тихо прикрылось на ночь.'
                );
              }}
              className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0d1629]/65 p-5 transition-colors hover:border-[#d8b778]/50"
            >
              <svg viewBox="0 0 110 110" className="h-24 w-24">
                <rect x="26" y="50" width="58" height="44" rx="3" fill="#5c1726" stroke="#d8b778" strokeWidth="1" />
                <polygon points="18,52 55,20 92,52" fill="#f5f3ef" stroke="#cad4e3" strokeWidth="1" />
                <rect x="66" y="24" width="9" height="18" fill="#462821" />
                <rect x="44" y="62" width="22" height="32" rx="10" fill={houseOpen ? '#ffdd88' : '#3a1b1f'} />
                <rect x="33" y="58" width="9" height="10" fill={houseOpen ? '#ffdf8c' : '#26344a'} />
                <rect x="68" y="58" width="9" height="10" fill={houseOpen ? '#ffdf8c' : '#26344a'} />
              </svg>
              <span className="mt-2 font-display text-lg text-[#fffaf2]">Крошечный домик</span>
              <span className="text-[11px] text-[#c7beab]">Открыть сюрприз</span>
            </button>

            {/* 6. Miniature Christmas Tree */}
            <button
              type="button"
              onClick={() => {
                winterAudio.playBell();
                setTreeLit((l) => !l);
                setMessage(!treeLit ? 'Миниатюрная ёлочка зажглась золотыми огоньками!' : 'Огоньки тихо погасли до следующего нажатия.');
              }}
              className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0d1629]/65 p-5 transition-colors hover:border-[#d8b778]/50"
            >
              <svg viewBox="0 0 110 110" className="h-24 w-24">
                <rect x="48" y="82" width="14" height="14" fill="#593524" />
                <polygon points="55,14 26,50 84,50" fill="#184734" />
                <polygon points="55,30 20,68 90,68" fill="#143c2c" />
                <polygon points="55,46 14,84 96,84" fill="#103224" />
                <polygon points="55,6 58,15 67,15 60,21 63,30 55,24 47,30 50,21 43,15 52,15" fill={treeLit ? '#f6d88d' : '#9b8b69'} />
                {[
                  [46, 40],
                  [64, 44],
                  [38, 60],
                  [56, 62],
                  [72, 60],
                  [32, 78],
                  [54, 76],
                  [76, 78],
                ].map(([cx, cy], i) => (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="3.2"
                    fill={treeLit ? (i % 2 === 0 ? '#ffdf8a' : '#e298a4') : '#5d6b66'}
                  />
                ))}
              </svg>
              <span className="mt-2 font-display text-lg text-[#fffaf2]">Ёлочка</span>
              <span className="text-[11px] text-[#c7beab]">{treeLit ? 'Выключить гирлянду' : 'Зажечь гирлянду'}</span>
            </button>

            {/* 7. Cute Snowman */}
            <button
              type="button"
              onClick={() => {
                winterAudio.playBell();
                setSnowmanHop(true);
                setMessage('Снеговичок подпрыгнул от радости и передал привет от всей зимней деревни!');
                window.setTimeout(() => setSnowmanHop(false), 600);
              }}
              className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0d1629]/65 p-5 transition-colors hover:border-[#d8b778]/50"
            >
              <svg viewBox="0 0 110 110" className={`h-24 w-24 transition-transform ${snowmanHop ? '-translate-y-3' : ''}`}>
                <circle cx="55" cy="74" r="22" fill="#f2f5fa" />
                <circle cx="55" cy="44" r="15" fill="#fafbfd" />
                <rect x="42" y="18" width="26" height="16" rx="2" fill="#21293a" />
                <rect x="37" y="31" width="36" height="4" rx="2" fill="#21293a" />
                <rect x="42" y="27" width="26" height="3.5" fill="#d8b778" />
                <circle cx="50" cy="42" r="2" fill="#181f2c" />
                <circle cx="60" cy="42" r="2" fill="#181f2c" />
                <polygon points="55,44 68,48 55,49" fill="#df7e3a" />
                <path d="M40 56 Q55 62 70 56" stroke="#7d2236" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
              <span className="mt-2 font-display text-lg text-[#fffaf2]">Снеговичок</span>
              <span className="text-[11px] text-[#c7beab]">Весело подпрыгнет</span>
            </button>

            {/* 8. Little Winter Bird */}
            <button
              type="button"
              onClick={() => {
                winterAudio.playStarChime();
                setBirdChirped((b) => !b);
                spawnHeart();
                setMessage('Зимняя птичка тихонько пропела: «Пусть каждый день будет добрым!»');
              }}
              className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0d1629]/65 p-5 transition-colors hover:border-[#d8b778]/50"
            >
              <svg viewBox="0 0 110 110" className={`h-24 w-24 transition-transform ${birdChirped ? '-translate-y-2 rotate-6' : ''}`}>
                <ellipse cx="54" cy="60" rx="24" ry="18" fill="#465e7e" />
                <ellipse cx="52" cy="64" rx="16" ry="12" fill="#df9ea0" />
                <path d="M32 58 Q16 52 14 64 Q24 67 34 65" fill="#324662" />
                <polygon points="75,54 89,58 75,63" fill="#e5b96d" />
                <circle cx="67" cy="54" r="2.5" fill="#131922" />
                <line x1="48" y1="78" x2="46" y2="92" stroke="#d8b778" strokeWidth="2.5" />
                <line x1="60" y1="78" x2="62" y2="92" stroke="#d8b778" strokeWidth="2.5" />
              </svg>
              <span className="mt-2 font-display text-lg text-[#fffaf2]">Зимняя птичка</span>
              <span className="text-[11px] text-[#c7beab]">Споёт коротенькую песню</span>
            </button>
          </div>

          <div className="relative z-10 mt-8 rounded-xl border border-[#d8b778]/30 bg-[#080f1d]/85 px-6 py-4 text-center">
            <p className="font-handwriting text-2xl text-[#edd19a]">{message}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
