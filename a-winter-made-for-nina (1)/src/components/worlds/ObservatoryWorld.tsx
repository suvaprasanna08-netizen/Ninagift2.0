import { useEffect, useRef, useState } from 'react';
import { Sparkles, Telescope } from 'lucide-react';
import { winterAudio } from '../../audio/winterAudio';
import { CONSTELLATIONS_DATA } from '../../data/gardenAndCalendarData';
import { SCENE_IMAGES } from '../../types/world';
import { HiddenStarButton } from '../HiddenStarButton';
import { SnowfallCanvas } from '../SnowfallCanvas';

interface ObservatoryWorldProps {
  collectedStars: string[];
  onCollectStar: (id: string, label: string) => void;
  discoveredConstellations: string[];
  onDiscoverConstellation: (id: string, name: string) => void;
}

export function ObservatoryWorld({
  collectedStars,
  onCollectStar,
  discoveredConstellations,
  onDiscoverConstellation,
}: ObservatoryWorldProps) {
  const [celebrating, setCelebrating] = useState(false);
  const [telescopeMode, setTelescopeMode] = useState(false);
  const [selectedConstellation, setSelectedConstellation] = useState<(typeof CONSTELLATIONS_DATA)[number] | null>(null);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const fwCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const target = new Date('2027-01-01T00:00:00').getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Grand Finale HTML5 Canvas Fireworks
  useEffect(() => {
    if (!celebrating) return;
    const canvas = fwCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      color: string;
      r: number;
    }

    let particles: Particle[] = [];
    const palette = ['#f6dd9c', '#edd19a', '#fffaf0', '#e4a9b2', '#c8c3e8'];

    const spawnBurst = () => {
      const cx = width * (0.18 + Math.random() * 0.64);
      const cy = height * (0.12 + Math.random() * 0.42);
      const color = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < 48; i++) {
        const angle = (i / 48) * Math.PI * 2 + Math.random() * 0.08;
        const speed = 1.4 + Math.random() * 3.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color,
          r: Math.random() * 2.2 + 1.1,
        });
      }
      winterAudio.playFirework();
    };

    spawnBurst();
    const burstTimer = window.setInterval(spawnBurst, 1550);

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles = particles.filter((p) => p.life > 0.02);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.032;
        p.vx *= 0.99;
        p.life -= 0.013;
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      window.clearInterval(burstTimer);
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
    };
  }, [celebrating]);

  const startCelebration = () => {
    setCelebrating(true);
    winterAudio.setMelody('palace');
    winterAudio.toggleMusic(true);
    winterAudio.playGiftOpen();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060b16] pb-20 pt-24">
      {/* Background Observatory Painting */}
      <img
        src={SCENE_IMAGES.observatory}
        alt="Новогодняя обсерватория с латунным телескопом, астрономическими часами и видом на зимний город"
        referrerPolicy="no-referrer"
        className={`fixed inset-0 h-full w-full object-cover transition-all duration-1000 ${
          celebrating ? 'brightness-110' : 'brightness-75'
        }`}
      />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#060b16]/60 via-[#060b16]/35 to-[#060b16]/90" />

      <SnowfallCanvas density={celebrating ? 95 : 55} speed={0.7} sparkle={celebrating} className="fixed" />
      {celebrating && <canvas ref={fwCanvasRef} className="pointer-events-none fixed inset-0 z-10 h-full w-full" />}

      <div className="relative z-20 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#d8b778]/25 pb-6">
          <div>
            <p className="text-xs tracking-[0.22em] text-[#edd19a]">Мир седьмой · Гранд-финал</p>
            <h1 className="font-display mt-1 text-4xl font-medium text-[#fffaf2] sm:text-5xl">
              Новогодняя обсерватория
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#e0d8c7]">
              Взгляните в телескоп, найдите пять созвездий и запустите праздничный салют в честь 2027 года.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setTelescopeMode((t) => !t)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#d8b778]/50 bg-[#0b1324]/85 px-4 py-2.5 text-sm text-[#edd19a] hover:bg-white/10"
            >
              <Telescope className="h-4 w-4" />
              {telescopeMode ? 'Скрыть звёздную карту' : 'Смотреть в телескоп'}
            </button>
            <button
              type="button"
              onClick={startCelebration}
              className="inline-flex items-center gap-2 rounded-lg bg-[#d8b778] px-5 py-2.5 text-sm font-medium text-[#16110c] hover:bg-[#edd19a]"
            >
              <Sparkles className="h-4 w-4" />
              {celebrating ? 'Салют сияет' : 'Запустить праздник'}
            </button>
          </div>
        </div>

        {/* Countdown Clock Strip */}
        <div className="mx-auto mb-10 grid max-w-2xl grid-cols-4 gap-3 rounded-xl border border-[#d8b778]/30 bg-[#080f1d]/80 p-5 text-center shadow-2xl">
          {[
            ['Дней', countdown.days],
            ['Часов', countdown.hours],
            ['Минут', countdown.minutes],
            ['Секунд', countdown.seconds],
          ].map(([label, val]) => (
            <div key={String(label)}>
              <p className="font-display text-3xl text-[#edd19a] tabular-nums sm:text-5xl">
                {String(val).padStart(2, '0')}
              </p>
              <p className="mt-1 text-xs text-[#cfc6b4]">{label}</p>
            </div>
          ))}
        </div>

        {/* Interactive Constellation Map (Telescope View) */}
        {telescopeMode && (
          <div className="relative mb-10 h-80 w-full animate-fade-rise overflow-hidden rounded-full border-4 border-[#d8b778]/65 bg-[#060d1f]/92 shadow-[0_0_60px_rgba(216,183,120,0.22)] sm:h-96 sm:rounded-2xl">
            <HiddenStarButton
              id="star-observatory"
              label="Полярная звезда"
              collected={collectedStars.includes('star-observatory')}
              onCollect={onCollectStar}
              className="absolute right-8 top-6 z-20"
            />
            {CONSTELLATIONS_DATA.map((c) => {
              const found = discoveredConstellations.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    winterAudio.playStarChime();
                    setSelectedConstellation(c);
                    onDiscoverConstellation(c.id, c.name);
                  }}
                  style={{ left: `${c.x}%`, top: `${c.y}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 p-2 focus:outline-none"
                >
                  <svg viewBox="0 0 90 64" className="h-16 w-24">
                    <polyline
                      points={c.points.map(([px, py]) => `${px},${py}`).join(' ')}
                      fill="none"
                      stroke={found ? '#edd19a' : 'rgba(237,209,154,0.45)'}
                      strokeWidth="1.2"
                    />
                    {c.points.map(([px, py], i) => (
                      <circle key={i} cx={px} cy={py} r={found ? 3 : 2.3} fill="#fff7df" />
                    ))}
                  </svg>
                  <span className="mt-0.5 block whitespace-nowrap text-xs text-[#edd19a] opacity-90 group-hover:opacity-100">
                    {c.name}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {selectedConstellation && telescopeMode && (
          <div className="mx-auto mb-10 max-w-xl animate-paper-reveal rounded-xl border border-[#d8b778]/35 bg-[#0b1324]/88 p-6 text-center">
            <p className="text-xs text-[#d8b778]">Открыто созвездие</p>
            <h3 className="font-display mt-1 text-2xl text-[#fffaf2]">{selectedConstellation.name}</h3>
            <p className="mt-2 font-handwriting text-2xl text-[#f4e4c2]">{selectedConstellation.message}</p>
          </div>
        )}

        {/* Grand Finale New Year Message */}
        <div
          className={`mx-auto max-w-3xl rounded-2xl border px-7 py-12 text-center shadow-2xl transition-all duration-1000 ${
            celebrating
              ? 'border-[#edd19a]/70 bg-[#0b1324]/82'
              : 'border-[#d8b778]/30 bg-[#0b1324]/72'
          }`}
        >
          <p className="text-xs tracking-[0.26em] text-[#edd19a]">2026 — 2027</p>
          <h2 className="font-display mt-3 text-balance text-4xl font-medium tracking-wide text-[#fffaf2] sm:text-6xl">
            С НОВЫМ ГОДОМ, НИНА!
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#ece2cf] sm:text-lg">
            Пусть новый год принесёт тебе тысячи счастливых моментов, удивительных открытий, исполнения желаний и поводов улыбаться.
          </p>
          <p className="mt-5 font-handwriting text-3xl text-[#edd19a]">
            Пусть каждый новый день будет немного волшебным.
          </p>
        </div>
      </div>
    </div>
  );
}
