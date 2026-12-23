import { useState } from 'react';
import { ArrowRight, Volume2 } from 'lucide-react';
import { winterAudio } from '../../audio/winterAudio';
import { SCENE_IMAGES } from '../../types/world';
import { HiddenStarButton } from '../HiddenStarButton';
import { SnowfallCanvas } from '../SnowfallCanvas';

interface ArrivalSceneProps {
  giftOpened: boolean;
  onGiftOpen: () => void;
  onEnterWorld: () => void;
  collectedStars: string[];
  onCollectStar: (id: string, label: string) => void;
}

export function ArrivalScene({
  giftOpened,
  onGiftOpen,
  onEnterWorld,
  collectedStars,
  onCollectStar,
}: ArrivalSceneProps) {
  const [opening, setOpening] = useState(giftOpened);
  const [bursting, setBursting] = useState(false);

  const handleOpenGift = () => {
    if (opening) return;
    setOpening(true);
    setBursting(true);
    winterAudio.playGiftOpen();
    winterAudio.toggleMusic(true);
    onGiftOpen();
    window.setTimeout(() => setBursting(false), 1800);
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#080f1d]">
      {/* Moscow Winter Night Backdrop */}
      <img
        src={SCENE_IMAGES.arrival}
        alt="Волшебная зимняя ночь в Москве с дворцом, снежными куполами и огнями над рекой"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
          opening ? 'scale-[1.03] brightness-110' : 'scale-100 brightness-90'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          opening
            ? 'bg-gradient-to-b from-[#080f1d]/45 via-[#080f1d]/25 to-[#080f1d]/80'
            : 'bg-gradient-to-b from-[#080f1d]/65 via-[#080f1d]/45 to-[#080f1d]/90'
        }`}
      />

      {/* Slowly drifting clouds glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#132344]/40 to-transparent"
      />

      {/* Live snowfall and golden sparkles */}
      <SnowfallCanvas density={opening ? 95 : 70} speed={opening ? 0.9 : 0.7} sparkle={opening} />

      {/* Distant moving Christmas train along the horizon */}
      <div aria-hidden="true" className="pointer-events-none absolute left-0 right-0 top-[53%] overflow-hidden opacity-75">
        <div className="animate-train-distant inline-flex items-end gap-1">
          <svg viewBox="0 0 180 28" className="h-6 w-44">
            <rect x="4" y="14" width="38" height="10" rx="2" fill="#2c131b" stroke="#d8b778" strokeWidth="0.7" />
            <rect x="8" y="16" width="8" height="5" fill="#f7d68d" />
            <rect x="19" y="16" width="8" height="5" fill="#f7d68d" />
            <rect x="30" y="16" width="8" height="5" fill="#f7d68d" />
            <rect x="46" y="14" width="38" height="10" rx="2" fill="#133227" stroke="#d8b778" strokeWidth="0.7" />
            <rect x="50" y="16" width="8" height="5" fill="#f7d68d" />
            <rect x="61" y="16" width="8" height="5" fill="#f7d68d" />
            <rect x="72" y="16" width="8" height="5" fill="#f7d68d" />
            <rect x="88" y="14" width="38" height="10" rx="2" fill="#4f1624" stroke="#d8b778" strokeWidth="0.7" />
            <rect x="92" y="16" width="8" height="5" fill="#f7d68d" />
            <rect x="103" y="16" width="8" height="5" fill="#f7d68d" />
            <rect x="114" y="16" width="8" height="5" fill="#f7d68d" />
            <path d="M130 24 V10 H148 V14 H164 L170 19 V24 Z" fill="#1b1416" stroke="#d8b778" strokeWidth="0.8" />
            <rect x="155" y="7" width="4" height="7" fill="#1b1416" />
            <circle cx="156" cy="4" r="2.2" fill="#f7f1e5" opacity="0.55" />
            <circle cx="149" cy="2" r="2.8" fill="#f7f1e5" opacity="0.35" />
            <circle cx="171" cy="20" r="2.5" fill="#ffdf8a" />
          </svg>
        </div>
      </div>

      {/* Sleeping bird on a decorated pine bough (top-left) */}
      <div aria-hidden="true" className="pointer-events-none absolute left-4 top-20 hidden opacity-90 sm:block">
        <svg viewBox="0 0 110 72" className="h-16 w-24 animate-sway">
          <path d="M0 16 Q38 22 76 14" stroke="#183829" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M22 18 L12 34 M34 19 L28 38 M48 18 L44 36 M60 17 L68 33" stroke="#1e4733" strokeWidth="3" strokeLinecap="round" />
          <circle cx="16" cy="34" r="4" fill="#d8b778" />
          <circle cx="44" cy="36" r="4.2" fill="#8b263c" />
          {/* Sleeping little winter bird */}
          <g transform="translate(46, 3)">
            <ellipse cx="14" cy="11" rx="11" ry="8" fill="#465872" />
            <ellipse cx="12" cy="12" rx="7" ry="5" fill="#d89d9b" opacity="0.85" />
            <path d="M4 11 Q-3 9 -6 14 Q0 15 5 14" fill="#36465c" />
            <path d="M22 9 L27 11 L22 13 Z" fill="#d8b778" />
            <path d="M18 9 Q20 11 22 9" stroke="#080f1d" strokeWidth="1.2" fill="none" />
          </g>
        </svg>
      </div>

      {/* Walking little fox across bottom snow */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-10 left-0 right-0 z-10 overflow-hidden opacity-90">
        <div className="animate-fox-stroll inline-block">
          <svg viewBox="0 0 96 52" className="h-11 w-20 animate-bob">
            <path d="M8 31 Q-4 22 10 15 Q20 18 22 28 Z" fill="#c96838" />
            <path d="M2 22 Q7 17 12 19 Q8 24 2 22 Z" fill="#faf4ea" />
            <ellipse cx="42" cy="32" rx="20" ry="11" fill="#c96838" />
            <ellipse cx="44" cy="36" rx="13" ry="6" fill="#f7e9d8" />
            <path d="M56 26 L68 12 L74 22 L84 26 L70 33 Z" fill="#d4723f" />
            <polygon points="62,17 65,9 69,17" fill="#b4552b" />
            <polygon points="68,17 72,9 75,18" fill="#d4723f" />
            <circle cx="83" cy="26" r="1.8" fill="#1c1412" />
            <circle cx="71" cy="23" r="1.3" fill="#1c1412" />
            <rect x="28" y="38" width="4" height="10" rx="2" fill="#2c1d18" />
            <rect x="37" y="39" width="4" height="9" rx="2" fill="#2c1d18" />
            <rect x="49" y="38" width="4" height="10" rx="2" fill="#2c1d18" />
            <rect x="57" y="38" width="4" height="10" rx="2" fill="#2c1d18" />
          </svg>
        </div>
      </div>

      {/* Rabbit carrying a tiny present (bottom-left) */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-12 left-6 z-10 hidden sm:block">
        <svg viewBox="0 0 88 70" className="h-16 w-20 animate-float-slow">
          <ellipse cx="34" cy="48" rx="16" ry="14" fill="#f1ece4" />
          <circle cx="18" cy="52" r="5" fill="#fffaf3" />
          <circle cx="44" cy="30" r="11" fill="#f7f3ec" />
          <ellipse cx="40" cy="14" rx="3.5" ry="11" transform="rotate(-12 40 14)" fill="#f7f3ec" />
          <ellipse cx="48" cy="14" rx="3.5" ry="11" transform="rotate(8 48 14)" fill="#e8cfd0" />
          <circle cx="49" cy="29" r="1.5" fill="#1f1716" />
          <circle cx="54" cy="32" r="1.4" fill="#c9858d" />
          {/* Scarf */}
          <path d="M35 38 Q44 43 52 38" stroke="#7d2236" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* Tiny present */}
          <rect x="56" y="42" width="18" height="16" rx="2" fill="#7d2236" stroke="#d8b778" strokeWidth="1" />
          <rect x="64" y="42" width="2.5" height="16" fill="#edd19a" />
          <rect x="56" y="48.5" width="18" height="2.5" fill="#edd19a" />
        </svg>
      </div>

      {/* Miniature snowman (bottom-right) */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-12 right-8 z-10 hidden sm:block">
        <svg viewBox="0 0 68 82" className="h-16 w-14">
          <circle cx="34" cy="58" r="16" fill="#f3f5f8" stroke="#cad4e3" strokeWidth="0.8" />
          <circle cx="34" cy="35" r="11.5" fill="#fafbfd" stroke="#cad4e3" strokeWidth="0.8" />
          <circle cx="30" cy="33" r="1.4" fill="#181c24" />
          <circle cx="38" cy="33" r="1.4" fill="#181c24" />
          <polygon points="34,35 45,38 34,39" fill="#d97b3b" />
          <rect x="22" y="44" width="24" height="5" rx="2" fill="#5c1726" />
          <rect x="38" y="47" width="4" height="12" rx="1.5" fill="#5c1726" />
          <rect x="25" y="13" width="18" height="13" rx="2" fill="#1e2433" />
          <rect x="21" y="23" width="26" height="3.5" rx="1.5" fill="#1e2433" />
          <rect x="25" y="20" width="18" height="3" fill="#d8b778" />
          <circle cx="34" cy="54" r="1.6" fill="#1f2533" />
          <circle cx="34" cy="61" r="1.6" fill="#1f2533" />
        </svg>
      </div>

      {/* Collectible Hidden Star */}
      <HiddenStarButton
        id="star-arrival"
        label="Звезда прибытия"
        collected={collectedStars.includes('star-arrival')}
        onCollect={onCollectStar}
        className="absolute right-[14%] top-[24%] z-20"
      />

      {/* Central Stage */}
      <div className="relative z-20 flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
        <p className="mb-3 text-xs tracking-[0.26em] text-[#edd19a] uppercase">
          2026 — 2027 · Рождество и Новый год
        </p>

        <h1 className="font-display max-w-3xl text-balance text-4xl font-medium tracking-tight text-[#fffaf2] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-6xl">
          A Winter Made for Nina
        </h1>
        <p className="mt-2 font-display text-lg italic text-[#e8d9be] sm:text-xl">
          A Little Universe of Christmas and New Year Magic
        </p>

        {/* Central Interactive Gift Box */}
        <div className="relative my-10 flex flex-col items-center">
          {/* Golden burst particles when opened */}
          {bursting && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {Array.from({ length: 18 }).map((_, idx) => {
                const angle = (idx / 18) * Math.PI * 2;
                const dist = 95 + (idx % 3) * 38;
                const tx = Math.cos(angle) * dist;
                const ty = Math.sin(angle) * dist - 35;
                return (
                  <span
                    key={idx}
                    className="absolute h-2 w-2 rounded-full bg-[#f6dd9c] shadow-[0_0_12px_rgba(246,221,156,0.95)]"
                    style={{
                      transform: `translate(${tx}px, ${ty}px)`,
                      opacity: 0,
                      transition: 'transform 1.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.5s ease-out',
                    }}
                  />
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={handleOpenGift}
            aria-label={opening ? 'Подарок открыт' : 'Открыть подарок для Нины'}
            className="group relative flex h-56 w-56 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#edd19a] sm:h-64 sm:w-64"
          >
            {/* Soft warm halo */}
            <div
              className={`absolute inset-4 rounded-full transition-all duration-1000 ${
                opening
                  ? 'scale-125 bg-[#edd19a]/35 blur-2xl'
                  : 'bg-[#d8b778]/20 blur-xl group-hover:scale-110 group-hover:bg-[#d8b778]/30'
              }`}
            />

            <svg viewBox="0 0 220 220" className="relative h-full w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.62)]">
              <defs>
                <linearGradient id="giftBody" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7c1f33" />
                  <stop offset="55%" stopColor="#5c1726" />
                  <stop offset="100%" stopColor="#3e0e18" />
                </linearGradient>
                <linearGradient id="goldRibbon" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f5dfa5" />
                  <stop offset="50%" stopColor="#d8b778" />
                  <stop offset="100%" stopColor="#b08943" />
                </linearGradient>
                <radialGradient id="insideGlow" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#fff4d1" />
                  <stop offset="55%" stopColor="#f2c86b" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#f2c86b" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft shadow on snow */}
              <ellipse cx="110" cy="186" rx="74" ry="12" fill="#040812" opacity="0.55" />

              {/* Golden radiance pouring out when open */}
              {opening && (
                <ellipse cx="110" cy="108" rx="68" ry="44" fill="url(#insideGlow)" className="animate-shimmer" />
              )}

              {/* Box Base */}
              <rect x="44" y="102" width="132" height="82" rx="4" fill="url(#giftBody)" stroke="#d8b778" strokeWidth="1" strokeOpacity="0.4" />
              {/* Vertical Champagne Ribbon */}
              <rect x="100" y="102" width="20" height="82" fill="url(#goldRibbon)" />
              {/* Horizontal Ribbon */}
              <rect x="44" y="138" width="132" height="14" fill="url(#goldRibbon)" />

              {/* Box Lid (lifts smoothly on click) */}
              <g
                className="transition-transform duration-1000"
                style={{
                  transform: opening ? 'translate(-22px, -58px) rotate(-18deg)' : 'translate(0px, 0px) rotate(0deg)',
                  transformOrigin: '44px 102px',
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <rect x="38" y="80" width="144" height="28" rx="4" fill="url(#giftBody)" stroke="#d8b778" strokeWidth="1" strokeOpacity="0.55" />
                <rect x="100" y="80" width="20" height="28" fill="url(#goldRibbon)" />
                {/* Bow */}
                <path
                  d="M110 80 C84 42, 46 56, 72 80 Z"
                  fill="url(#goldRibbon)"
                  className={opening ? 'opacity-80' : 'opacity-100'}
                />
                <path
                  d="M110 80 C136 42, 174 56, 148 80 Z"
                  fill="url(#goldRibbon)"
                  className={opening ? 'opacity-80' : 'opacity-100'}
                />
                <circle cx="110" cy="79" r="9" fill="#edd19a" stroke="#9f7836" strokeWidth="1" />
              </g>

              {/* Personalised Tag reading "Нине" */}
              <g transform={opening ? 'translate(148, 128) rotate(16)' : 'translate(140, 118) rotate(8)'} className="transition-transform duration-700">
                <line x1="-14" y1="-8" x2="2" y2="8" stroke="#edd19a" strokeWidth="1.2" />
                <rect x="0" y="4" width="52" height="26" rx="3" fill="#fbf5ea" stroke="#b68e46" strokeWidth="1" />
                <circle cx="7" cy="17" r="2" fill="#5c1726" />
                <text
                  x="30"
                  y="22"
                  textAnchor="middle"
                  fill="#441620"
                  fontSize="14"
                  fontFamily="Marck Script, Cormorant Garamond, serif"
                >
                  Нине
                </text>
              </g>
            </svg>
          </button>

          {!opening ? (
            <p className="mt-2 text-sm text-[#e8dcc4] drop-shadow">
              Нажмите на подарок, чтобы развязать ленту
            </p>
          ) : (
            <div className="mt-4 max-w-2xl animate-fade-rise rounded-xl border border-[#d8b778]/30 bg-[#0b1324]/82 px-7 py-6 shadow-2xl">
              <p className="font-display text-2xl font-medium leading-snug text-[#fffaf2] sm:text-3xl">
                Нина, добро пожаловать в твой маленький зимний мир.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#dfd5c2] sm:text-base">
                Здесь тебя ждут маленькие чудеса, красивые сюрпризы и немного волшебства.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={onEnterWorld}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#d8b778] px-7 py-3 text-sm font-medium text-[#16110c] transition-colors hover:bg-[#edd19a] whitespace-nowrap"
                >
                  <span>Войти в зимний мир</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#c7beab]">
                  <Volume2 className="h-3.5 w-3.5 text-[#d8b778]" />
                  <span>Включена тихая зимняя мелодия</span>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
