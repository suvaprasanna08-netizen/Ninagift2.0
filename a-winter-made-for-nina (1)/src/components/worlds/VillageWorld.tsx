import { useState } from 'react';
import { Coffee, Compass, Flower2, Gift, Sparkles, X } from 'lucide-react';
import { winterAudio } from '../../audio/winterAudio';
import { SCENE_IMAGES, type WorldId } from '../../types/world';
import { HiddenStarButton } from '../HiddenStarButton';
import { SnowfallCanvas } from '../SnowfallCanvas';

interface VillageSpot {
  id: string;
  title: string;
  subtitle: string;
  left: string;
  top: string;
  description: string;
  surprise: string;
  actionLabel?: string;
  actionWorld?: WorldId;
}

const VILLAGE_SPOTS: VillageSpot[] = [
  {
    id: 'bakery',
    title: 'Пекарня у фонаря',
    subtitle: 'Тёплый хлеб и корица',
    left: '16%',
    top: '56%',
    description: 'В окнах пекарни пахнет ванилью, свежими круассанами и имбирным печеньем. Пекарь бережёт самую хрустящую булочку с миндалём специально для гостей из зимней Москвы.',
    surprise: 'Секрет пекарни: «Секрет доброго дня — начинать его с тепла, не торопя время.»',
  },
  {
    id: 'flower-shop',
    title: 'Цветочная лавка',
    subtitle: 'Белые лилии и розы',
    left: '31%',
    top: '52%',
    description: 'За расписным зелёным фасадом даже в декабре цветут белые лилии, розовые орхидеи и нежные садовые розы. В воздухе слышен аромат хвои и свежего эвкалипта.',
    surprise: 'Вы можете собрать собственный букет в Вечном цветочном саду!',
    actionLabel: 'Перейти в Цветочный сад',
    actionWorld: 'garden',
  },
  {
    id: 'chocolate-shop',
    title: 'Шоколадная лавка',
    subtitle: 'Трюфели и горячий шоколад',
    left: '84%',
    top: '57%',
    description: 'Маленький бутик шоколатье полон хрустящих пралине, золотых обёрток и кружек с тягучим какао и облаками зефира.',
    surprise: 'Во дворце открыта целая Шоколадная комната, где можно собрать свою коробку конфет.',
    actionLabel: 'В Шоколадную комнату',
    actionWorld: 'palace',
  },
  {
    id: 'market',
    title: 'Рождественская площадь',
    subtitle: 'Главная ёлка и ярмарка',
    left: '58%',
    top: '48%',
    description: 'На заснеженной площади сияет большая ёлка, а рядом жители деревни обмениваются тёплыми пожеланиями, шерстяными шарфами и стеклянными шарами ручной работы.',
    surprise: 'В тихие вечера здесь слышны колокольчики и смех, а в небе пролетают золотые искры.',
    actionLabel: 'Открыть Занятия',
    actionWorld: 'activities',
  },
  {
    id: 'bridge',
    title: 'Деревянный мостик',
    subtitle: 'Замёрзшее озеро',
    left: '50%',
    top: '74%',
    description: 'Старый арочный мостик соединяет два берега. Если присмотреться к прозрачному льду прямо под ним, можно заметить мягкое золотистое свечение...',
    surprise: 'Тайное послание подо льдом: «Нина, даже в самую холодную зиму всегда остаётся тепло, которое берегут именно для тебя.»',
  },
];

interface VillageWorldProps {
  onNavigate: (world: WorldId) => void;
  collectedStars: string[];
  onCollectStar: (id: string, label: string) => void;
  foundLakeMessage: boolean;
  onFoundLakeMessage: () => void;
}

export function VillageWorld({
  onNavigate,
  collectedStars,
  onCollectStar,
  foundLakeMessage,
  onFoundLakeMessage,
}: VillageWorldProps) {
  const [selectedSpot, setSelectedSpot] = useState<VillageSpot | null>(null);
  const [secretVillageOpen, setSecretVillageOpen] = useState(false);

  const openSpot = (spot: VillageSpot) => {
    winterAudio.playBell();
    setSelectedSpot(spot);
    if (spot.id === 'bridge') {
      onFoundLakeMessage();
    }
  };

  return (
    <div className="min-h-screen bg-[#080f1d] pb-20 pt-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#d8b778]/20 pb-6">
          <div>
            <p className="text-xs tracking-[0.2em] text-[#d8b778]">Мир первый</p>
            <h1 className="font-display mt-1 text-4xl font-medium text-[#fffaf2] sm:text-5xl">
              Рождественская деревня
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#cfc6b4]">
              Нажмите на подсвеченные домики, площадь или деревянный мостик, чтобы заглянуть внутрь и найти зимние секреты.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#c7beab]">
            <span>{foundLakeMessage ? 'Послание подо льдом найдено' : 'Поищите тайну под мостом'}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                winterAudio.playStarChime();
                setSecretVillageOpen(true);
              }}
              className="text-[#edd19a] underline decoration-[#d8b778]/40 underline-offset-4 transition-colors hover:text-white whitespace-nowrap"
            >
              Мини-деревня в лесу
            </button>
          </div>
        </div>

        {/* Interactive Village Panorama */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#d8b778]/25 bg-[#0c1629] shadow-2xl">
          <img
            src={SCENE_IMAGES.village}
            alt="Европейская рождественская деревня среди заснеженных гор с пекарней, цветочной и шоколадной лавкой"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080f1d]/60 via-transparent to-[#080f1d]/25" />
          <SnowfallCanvas density={55} speed={0.75} />

          {/* Animated little penguin gliding near the lake */}
          <div aria-hidden="true" className="pointer-events-none absolute bottom-[11%] left-[37%] hidden sm:block">
            <svg viewBox="0 0 40 42" className="h-9 w-9 animate-float-slow">
              <ellipse cx="20" cy="24" rx="11" ry="14" fill="#1b2638" />
              <ellipse cx="20" cy="26" rx="7" ry="10" fill="#f7f7fa" />
              <circle cx="17" cy="17" r="1.3" fill="#121821" />
              <circle cx="23" cy="17" r="1.3" fill="#121821" />
              <polygon points="18,19 22,19 20,23" fill="#e08c45" />
              <path d="M12 22 Q20 26 28 22" stroke="#7d2236" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Clickable Village Spots */}
          {VILLAGE_SPOTS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => openSpot(spot)}
              style={{ left: spot.left, top: spot.top }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[#d8b778]/70 bg-[#080f1d]/80 px-3 py-1.5 text-left shadow-xl transition-all duration-200 hover:scale-105 hover:border-[#edd19a] hover:bg-[#5c1726]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#edd19a]"
            >
              <span className="block whitespace-nowrap font-display text-sm font-medium text-[#fffaf2] sm:text-base">
                {spot.title}
              </span>
            </button>
          ))}

          {/* Hidden Star near the bridge */}
          <HiddenStarButton
            id="star-village"
            label="Звезда деревни"
            collected={collectedStars.includes('star-village')}
            onCollect={onCollectStar}
            className="absolute left-[46%] top-[62%] z-10"
          />
        </div>

        {/* Clean Unboxed Village Directory Below */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VILLAGE_SPOTS.map((spot, idx) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => openSpot(spot)}
              className="group rounded-xl border border-[#d8b778]/15 bg-[#0e172a]/70 p-6 text-left transition-colors hover:border-[#d8b778]/45 hover:bg-[#13203a]"
            >
              <p className="text-xs text-[#d8b778] tabular-nums">0{idx + 1} · {spot.subtitle}</p>
              <h2 className="font-display mt-2 text-2xl text-[#fffaf2] group-hover:text-[#edd19a]">
                {spot.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#cfc6b4]">
                {spot.description}
              </p>
            </button>
          ))}

          <button
            type="button"
            onClick={() => onNavigate('palace')}
            className="flex flex-col justify-between rounded-xl border border-[#d8b778]/35 bg-[#5c1726]/35 p-6 text-left transition-colors hover:bg-[#5c1726]/55"
          >
            <div>
              <p className="text-xs text-[#edd19a]">Далее по маршруту</p>
              <h2 className="font-display mt-2 text-2xl text-[#fffaf2]">Рождественский дворец</h2>
              <p className="mt-2 text-sm text-[#e3d7c3]">
                Семь залов: камин со спящим котёнком, шоколадная комната, рояль, тайная библиотека и балкон желаний.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-[#edd19a]">
              <Compass className="h-3.5 w-3.5" />
              Войти во дворец
            </span>
          </button>
        </div>
      </div>

      {/* Selected Building Modal */}
      {selectedSpot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSelectedSpot(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg animate-paper-reveal rounded-xl border border-[#d8b778]/40 bg-[#0d1629] p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedSpot(null)}
              aria-label="Закрыть"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg text-[#d8b778] hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-xs tracking-[0.18em] text-[#d8b778]">{selectedSpot.subtitle}</p>
            <h3 className="font-display mt-1 text-3xl text-[#fffaf2]">{selectedSpot.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#dfd6c5]">{selectedSpot.description}</p>
            <div className="mt-5 border-t border-[#d8b778]/20 pt-4">
              <p className="font-handwriting text-2xl leading-snug text-[#edd19a]">
                {selectedSpot.surprise}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {selectedSpot.actionWorld && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSpot(null);
                    onNavigate(selectedSpot.actionWorld!);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#d8b778] px-5 py-2.5 text-sm font-medium text-[#16110c] hover:bg-[#edd19a]"
                >
                  {selectedSpot.id === 'flower-shop' ? (
                    <Flower2 className="h-4 w-4" />
                  ) : selectedSpot.id === 'chocolate-shop' ? (
                    <Coffee className="h-4 w-4" />
                  ) : (
                    <Gift className="h-4 w-4" />
                  )}
                  {selectedSpot.actionLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedSpot(null)}
                className="rounded-lg border border-white/15 px-5 py-2.5 text-sm text-[#e8dfcf] hover:bg-white/5"
              >
                Вернуться в деревню
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Secret Miniature Village Modal */}
      {secretVillageOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSecretVillageOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md animate-paper-reveal rounded-xl border border-[#d8b778]/45 bg-[#0e201b] p-7 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSecretVillageOpen(false)}
              aria-label="Закрыть"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg text-[#d8b778] hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
            <Sparkles className="mx-auto mb-3 h-7 w-7 text-[#edd19a]" />
            <h3 className="font-display text-3xl text-[#fffaf2]">Крошечная деревня в сосновом бору</h3>
            <div className="my-5 flex justify-center">
              <svg viewBox="0 0 220 96" className="h-24 w-56">
                <rect x="0" y="76" width="220" height="20" rx="8" fill="#dfe6f0" opacity="0.22" />
                <polygon points="34,76 52,32 70,76" fill="#1b4332" />
                <polygon points="154,76 172,26 190,76" fill="#1b4332" />
                <rect x="78" y="48" width="34" height="28" fill="#5c1726" />
                <polygon points="72,48 95,30 118,48" fill="#f7f1e5" />
                <rect x="88" y="57" width="12" height="10" fill="#ffd98a" />
                <rect x="118" y="54" width="28" height="22" fill="#2c3e5e" />
                <polygon points="113,54 132,39 151,54" fill="#f7f1e5" />
                <rect x="126" y="61" width="9" height="8" fill="#ffd98a" />
              </svg>
            </div>
            <p className="text-sm leading-relaxed text-[#e0dfd5]">
              Вы заглянули за еловую рощу и нашли крошечный городок, где живут только добрые сны и зимние сказки. Пусть самые светлые из них найдут дорогу к вам в 2027 году.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
