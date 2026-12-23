import { useState } from 'react';
import { KeyRound, Star, Volume2, X } from 'lucide-react';
import { winterAudio } from './audio/winterAudio';
import { AudioDock } from './components/AudioDock';
import { ArrivalScene } from './components/worlds/ArrivalScene';
import { ActivitiesWorld } from './components/worlds/ActivitiesWorld';
import { ChristmasWorld } from './components/worlds/ChristmasWorld';
import { FlowerGardenWorld } from './components/worlds/FlowerGardenWorld';
import { LettersWorld } from './components/worlds/LettersWorld';
import { LittleThingsRoom } from './components/worlds/LittleThingsRoom';
import { ObservatoryWorld } from './components/worlds/ObservatoryWorld';
import { PalaceWorld } from './components/worlds/PalaceWorld';
import { PresentsWorld } from './components/worlds/PresentsWorld';
import { VillageWorld } from './components/worlds/VillageWorld';
import { useWinterProgress } from './hooks/useWinterProgress';
import type { WorldId } from './types/world';

const PRIMARY_NAV: { id: WorldId; label: string }[] = [
  { id: 'village', label: 'Деревня' },
  { id: 'palace', label: 'Дворец' },
  { id: 'garden', label: 'Сад' },
  { id: 'presents', label: 'Подарки' },
  { id: 'observatory', label: 'Обсерватория' },
];

const ATLAS_WORLDS: { id: WorldId; title: string; subtitle: string }[] = [
  { id: 'arrival', title: 'Волшебное прибытие', subtitle: 'Зимняя Москва и главный подарок' },
  { id: 'village', title: 'Рождественская деревня', subtitle: 'Пекарня, лавки, площадь и озеро' },
  { id: 'palace', title: 'Рождественский дворец', subtitle: 'Семь залов, камин, рояль и библиотека' },
  { id: 'little-things', title: 'Комната маленьких чудес', subtitle: 'Мишка, пингвин, котёнок и зайчик' },
  { id: 'garden', title: 'Вечный цветочный сад', subtitle: 'Лилии, розы, орхидеи и букет' },
  { id: 'presents', title: 'Комната сотни подарков', subtitle: 'Письма, стихи и секретные коробки' },
  { id: 'activities', title: 'Зимние занятия', subtitle: 'Снежный шар, календарь, мозаика и поезд' },
  { id: 'letters', title: 'Личные письма', subtitle: '7 рукописных конвертов с сургучом' },
  { id: 'christmas', title: 'С Рождеством', subtitle: 'Ёлка, пожелания и тёплый камин' },
  { id: 'observatory', title: 'Новогодняя обсерватория', subtitle: 'Телескоп, созвездия и салют 2027' },
];

export default function App() {
  const [world, setWorld] = useState<WorldId>('arrival');
  const [atlasOpen, setAtlasOpen] = useState(false);
  const [audioOpen, setAudioOpen] = useState(false);

  const {
    progress,
    toast,
    markGiftOpened,
    collectStar,
    openPresent,
    openCalendarDoor,
    markLetterRead,
    discoverConstellation,
    setFoundKey,
    setFoundLakeMessage,
    setFoundSecretGarden,
    setPuzzleSolved,
    addLantern,
    saveChocolateBox,
    saveBouquet,
  } = useWinterProgress();

  const navigate = (next: WorldId) => {
    winterAudio.playPageTurn();
    setWorld(next);
    setAtlasOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#080f1d] text-[#f7f1e5]">
      {/* Strict 3-Zone Top Bar */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          world === 'arrival'
            ? 'bg-gradient-to-b from-[#080f1d]/80 to-transparent'
            : 'border-b border-[#d8b778]/18 bg-[#080f1d]/92'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-8 px-5 sm:px-8">
          <button
            type="button"
            onClick={() => navigate('arrival')}
            className="font-display text-xl font-medium tracking-wide text-[#fffaf2] transition-colors hover:text-[#edd19a] whitespace-nowrap shrink-0"
          >
            Зимний мир Нины
          </button>

          <nav aria-label="Основные миры" className="hidden items-center gap-7 md:flex">
            {PRIMARY_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`border-b py-1 text-sm transition-colors whitespace-nowrap shrink-0 ${
                  world === item.id
                    ? 'border-[#d8b778] text-[#edd19a]'
                    : 'border-transparent text-[#dcd2bf] hover:text-[#fffaf2]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setAtlasOpen(true)}
            className="rounded-lg border border-[#d8b778]/45 bg-[#0e1729]/85 px-4 py-2 text-xs font-medium text-[#edd19a] transition-colors hover:bg-[#d8b778] hover:text-[#16110c] whitespace-nowrap shrink-0"
          >
            Атлас миров
          </button>
        </div>
      </header>

      {/* Main Active World */}
      <main>
        {world === 'arrival' && (
          <ArrivalScene
            giftOpened={progress.giftOpened}
            onGiftOpen={markGiftOpened}
            onEnterWorld={() => navigate('village')}
            collectedStars={progress.collectedStars}
            onCollectStar={collectStar}
          />
        )}

        {world === 'village' && (
          <VillageWorld
            onNavigate={navigate}
            collectedStars={progress.collectedStars}
            onCollectStar={collectStar}
            foundLakeMessage={progress.foundLakeMessage}
            onFoundLakeMessage={setFoundLakeMessage}
          />
        )}

        {world === 'palace' && (
          <PalaceWorld
            onNavigate={navigate}
            collectedStars={progress.collectedStars}
            onCollectStar={collectStar}
            foundKey={progress.foundKey}
            onFoundKey={setFoundKey}
            foundSecretGarden={progress.foundSecretGarden}
            onFoundSecretGarden={setFoundSecretGarden}
            savedChocolateBox={progress.chocolateBox}
            onSaveChocolateBox={saveChocolateBox}
            lanterns={progress.lanterns}
            onAddLantern={addLantern}
          />
        )}

        {world === 'little-things' && (
          <LittleThingsRoom
            collectedStars={progress.collectedStars}
            onCollectStar={collectStar}
          />
        )}

        {world === 'garden' && (
          <FlowerGardenWorld
            collectedStars={progress.collectedStars}
            onCollectStar={collectStar}
            savedBouquet={progress.bouquet}
            onSaveBouquet={saveBouquet}
          />
        )}

        {world === 'presents' && (
          <PresentsWorld
            progress={progress}
            onOpenPresent={openPresent}
            onCollectStar={collectStar}
          />
        )}

        {world === 'activities' && (
          <ActivitiesWorld
            progress={progress}
            onNavigate={navigate}
            onOpenCalendarDoor={openCalendarDoor}
            onAddLantern={addLantern}
            onSaveChocolateBox={saveChocolateBox}
            onSaveBouquet={saveBouquet}
            onCollectStar={collectStar}
            onPuzzleSolved={setPuzzleSolved}
          />
        )}

        {world === 'letters' && (
          <LettersWorld progress={progress} onReadLetter={markLetterRead} />
        )}

        {world === 'christmas' && <ChristmasWorld />}

        {world === 'observatory' && (
          <ObservatoryWorld
            collectedStars={progress.collectedStars}
            onCollectStar={collectStar}
            discoveredConstellations={progress.discoveredConstellations}
            onDiscoverConstellation={discoverConstellation}
          />
        )}
      </main>

      {/* Quiet Editorial Footer (non-arrival worlds) */}
      {world !== 'arrival' && (
        <footer className="relative z-20 border-t border-[#d8b778]/15 bg-[#070d19] py-8">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 text-xs text-[#bfb6a4] sm:px-8">
            <p className="font-display text-base text-[#e8dcc4]">A Winter Made for Nina · 2026–2027</p>
            <div className="flex flex-wrap items-center gap-5">
              <button type="button" onClick={() => navigate('little-things')} className="hover:text-[#edd19a]">
                Мелочи
              </button>
              <button type="button" onClick={() => navigate('activities')} className="hover:text-[#edd19a]">
                Занятия
              </button>
              <button type="button" onClick={() => navigate('letters')} className="hover:text-[#edd19a]">
                Письма
              </button>
              <button type="button" onClick={() => navigate('christmas')} className="hover:text-[#edd19a]">
                Рождество
              </button>
              <button type="button" onClick={() => navigate('observatory')} className="hover:text-[#edd19a]">
                Новый год
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Subtle Floating Audio Trigger (Bottom Right) */}
      <button
        type="button"
        onClick={() => setAudioOpen((o) => !o)}
        aria-label="Открыть настройки звука"
        className="fixed bottom-4 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#d8b778]/45 bg-[#0b1324]/92 text-[#edd19a] shadow-xl transition-transform hover:scale-105"
      >
        <Volume2 className="h-4 w-4" />
      </button>

      <AudioDock open={audioOpen} onClose={() => setAudioOpen(false)} />

      {/* Atlas of All Worlds Drawer */}
      {atlasOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70" onClick={() => setAtlasOpen(false)}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#d8b778]/25 bg-[#0a1222] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#d8b778]/20 pb-4">
              <div>
                <h2 className="font-display text-2xl text-[#fffaf2]">Атлас зимнего мира</h2>
                <p className="text-xs text-[#c7beab]">Выберите любую главу сказки</p>
              </div>
              <button
                type="button"
                onClick={() => setAtlasOpen(false)}
                aria-label="Закрыть атлас"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#d8b778] hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quiet Progress Summary */}
            <div className="my-4 flex items-center justify-between border-b border-white/10 pb-4 text-xs text-[#dcd2bf]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#edd19a] text-[#edd19a]" />
                Звёзды: {progress.collectedStars.length}/10
              </span>
              <span className="tabular-nums">Подарки: {progress.openedPresents.length}/25</span>
              {progress.foundKey && (
                <span className="inline-flex items-center gap-1 text-[#edd19a]">
                  <KeyRound className="h-3.5 w-3.5" />
                  Ключ
                </span>
              )}
            </div>

            <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
              {ATLAS_WORLDS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`flex w-full items-start justify-between rounded-lg px-4 py-3 text-left transition-colors ${
                    world === item.id ? 'bg-[#d8b778]/18 text-[#edd19a]' : 'hover:bg-white/5 text-[#f7f1e5]'
                  }`}
                >
                  <div>
                    <p className="font-display text-xl leading-tight">{item.title}</p>
                    <p className="mt-0.5 text-xs text-[#bdb4a3]">{item.subtitle}</p>
                  </div>
                  <span className="text-xs text-[#d8b778]/75 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-4 border-t border-[#d8b778]/15 pt-4">
              <button
                type="button"
                onClick={() => {
                  setAtlasOpen(false);
                  setAudioOpen(true);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#d8b778]/35 py-2.5 text-xs text-[#edd19a] hover:bg-white/5"
              >
                <Volume2 className="h-4 w-4" />
                Открыть настройки музыки и звуков
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gentle Discovery Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 animate-fade-rise rounded-lg border border-[#edd19a]/55 bg-[#0b1324]/95 px-5 py-2.5 text-center text-xs text-[#fffaf2] shadow-2xl whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
