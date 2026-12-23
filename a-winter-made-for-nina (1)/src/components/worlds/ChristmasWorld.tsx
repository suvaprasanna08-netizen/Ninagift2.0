import { useState } from 'react';
import { Flame, Gift, Sparkles } from 'lucide-react';
import { winterAudio } from '../../audio/winterAudio';
import { SCENE_IMAGES } from '../../types/world';
import { SnowfallCanvas } from '../SnowfallCanvas';

const ORNAMENT_COLORS = ['#edd19a', '#a8324a', '#d4a5a8', '#b8b3d1', '#f7f1e5'];

export function ChristmasWorld() {
  const [ornaments, setOrnaments] = useState<{ x: number; y: number; color: string }[]>([
    { x: 50, y: 34, color: '#edd19a' },
    { x: 43, y: 50, color: '#a8324a' },
    { x: 57, y: 52, color: '#f7f1e5' },
  ]);
  const [exchanged, setExchanged] = useState(false);
  const [fireOn, setFireOn] = useState(false);

  const addOrnament = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    winterAudio.playBell();
    setOrnaments((prev) => [
      ...prev.slice(-18),
      { x, y, color: ORNAMENT_COLORS[prev.length % ORNAMENT_COLORS.length] },
    ]);
  };

  return (
    <div className="relative min-h-screen bg-[#0a1019] pb-20 pt-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#d8b778]/30 bg-[#0d1624] shadow-2xl">
          <img
            src={SCENE_IMAGES.palace}
            alt="Тёплое рождественское празднование у высокой украшенной ёлки"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <SnowfallCanvas density={50} speed={0.55} sparkle />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 p-7 sm:p-12 lg:grid-cols-2">
            <div className="flex flex-col items-center">
              <svg
                viewBox="0 0 220 260"
                onClick={addOrnament}
                className="h-80 w-64 cursor-pointer drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
              >
                <rect x="96" y="218" width="28" height="30" fill="#593524" />
                <polygon points="110,26 54,104 166,104" fill="#184734" />
                <polygon points="110,64 40,158 180,158" fill="#143c2c" />
                <polygon points="110,104 24,218 196,218" fill="#103224" />
                <polygon points="110,8 116,24 134,24 120,34 126,50 110,40 94,50 100,34 86,24 104,24" fill="#f5d88d" />
                {ornaments.map((o, i) => (
                  <circle
                    key={i}
                    cx={(o.x / 100) * 220}
                    cy={(o.y / 100) * 260}
                    r="6.5"
                    fill={o.color}
                    stroke="#fffaf0"
                    strokeWidth="0.9"
                  />
                ))}
              </svg>
              <p className="mt-2 text-xs text-[#d8cfbe]">Нажмите на ёлку, чтобы повесить новое украшение</p>
            </div>

            <div className="space-y-5">
              <p className="text-xs tracking-[0.22em] text-[#edd19a]">Праздничный вечер</p>
              <h1 className="font-display text-4xl font-medium text-[#fffaf2] sm:text-6xl">
                С Рождеством, Нина!
              </h1>
              <p className="text-base leading-relaxed text-[#e5dccb]">
                Пусть этот светлый зимний праздник наполнит твой дом спокойствием, уютом, приятными встречами и добрым смехом. Пусть в каждом дне найдётся место теплу, вдохновению и маленькому чуду.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    winterAudio.playGiftOpen();
                    setExchanged(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#d8b778] px-5 py-2.5 text-sm font-medium text-[#16110c] hover:bg-[#edd19a]"
                >
                  <Gift className="h-4 w-4" />
                  Обменяться пожеланиями
                </button>
                <button
                  type="button"
                  onClick={() => setFireOn(winterAudio.toggleFireplace())}
                  className={`inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm transition-colors ${
                    fireOn ? 'border-[#edd19a] bg-[#5c1726]/70 text-[#fffaf2]' : 'border-[#d8b778]/35 text-[#edd19a] hover:bg-white/5'
                  }`}
                >
                  <Flame className="h-4 w-4" />
                  {fireOn ? 'Камин звучит' : 'Звук камина'}
                </button>
              </div>

              {exchanged && (
                <div className="animate-paper-reveal rounded-xl border border-[#d8b778]/35 bg-[#080f1d]/80 p-5">
                  <div className="flex items-center gap-2 text-xs text-[#edd19a]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Ответный рождественский конверт</span>
                  </div>
                  <p className="mt-2 font-handwriting text-2xl text-[#f7e9cb]">
                    Спасибо за твоё тепло и доброту. Пусть в ответ мир щедро возвращает тебе всё самое светлое!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
