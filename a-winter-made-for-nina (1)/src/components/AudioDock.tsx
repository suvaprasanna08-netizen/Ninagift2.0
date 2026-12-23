import { Flame, Music, Pause, Play, Volume2, VolumeX, Wind, X } from 'lucide-react';
import { useState } from 'react';
import { MELODY_OPTIONS, type MelodyId, winterAudio } from '../audio/winterAudio';

interface AudioDockProps {
  open: boolean;
  onClose: () => void;
}

export function AudioDock({ open, onClose }: AudioDockProps) {
  const [playing, setPlaying] = useState(winterAudio.isMusicPlaying());
  const [muted, setMuted] = useState(winterAudio.getMuted());
  const [volume, setVolume] = useState(winterAudio.getVolume());
  const [melody, setMelody] = useState<MelodyId>(winterAudio.getMelody());
  const [fire, setFire] = useState(false);
  const [wind, setWind] = useState(false);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Управление звуком и атмосферой"
      className="fixed bottom-4 right-4 z-50 w-[min(360px,calc(100vw-2rem))] rounded-xl border border-[#d8b778]/30 bg-[#0b1324]/95 p-5 shadow-2xl"
    >
      <div className="mb-4 flex items-center justify-between border-b border-[#d8b778]/15 pb-3">
        <div>
          <h3 className="font-display text-xl text-[#f7f1e5]">Звук и атмосфера</h3>
          <p className="text-xs text-[#c7beab]">Живой зимний звук прямо в браузере</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть панель звука"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-[#d8b778] transition-colors hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying(winterAudio.toggleMusic())}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#d8b778] px-4 py-2.5 text-sm font-medium text-[#14100d] transition-colors hover:bg-[#edd19a] whitespace-nowrap"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playing ? 'Остановить музыку' : 'Включить музыку'}
          </button>
          <button
            type="button"
            onClick={() => {
              const next = !muted;
              setMuted(next);
              winterAudio.setMuted(next);
            }}
            aria-label={muted ? 'Включить звук' : 'Выключить звук'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d8b778]/30 text-[#f7f1e5] transition-colors hover:bg-white/10"
          >
            {muted ? <VolumeX className="h-4 w-4 text-[#d4a5a8]" /> : <Volume2 className="h-4 w-4 text-[#d8b778]" />}
          </button>
        </div>

        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-xs text-[#c7beab]">
            <span>Громкость</span>
            <span className="tabular-nums text-[#f7f1e5]">{Math.round(volume * 100)}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.02}
            value={volume}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setVolume(v);
              winterAudio.setVolume(v);
            }}
            className="w-full accent-[#d8b778]"
          />
        </label>

        <div>
          <p className="mb-2 flex items-center gap-1.5 text-xs text-[#c7beab]">
            <Music className="h-3.5 w-3.5 text-[#d8b778]" />
            <span>Мелодия</span>
          </p>
          <div className="grid grid-cols-1 gap-1.5">
            {MELODY_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setMelody(opt.id);
                  winterAudio.setMelody(opt.id);
                  if (!playing) {
                    setPlaying(winterAudio.toggleMusic(true));
                  }
                }}
                className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                  melody === opt.id
                    ? 'border-[#d8b778] bg-[#d8b778]/15 text-[#f7f1e5]'
                    : 'border-white/10 text-[#c7beab] hover:bg-white/5 hover:text-[#f7f1e5]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-[#d8b778]/15 pt-3">
          <button
            type="button"
            onClick={() => setFire(winterAudio.toggleFireplace())}
            className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs transition-colors ${
              fire
                ? 'border-[#d8b778] bg-[#5c1726]/60 text-[#f7f1e5]'
                : 'border-white/10 text-[#c7beab] hover:bg-white/5'
            }`}
          >
            <Flame className="h-3.5 w-3.5 text-[#edd19a]" />
            Камин
          </button>
          <button
            type="button"
            onClick={() => setWind(winterAudio.toggleWind())}
            className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs transition-colors ${
              wind
                ? 'border-[#d8b778] bg-[#162742] text-[#f7f1e5]'
                : 'border-white/10 text-[#c7beab] hover:bg-white/5'
            }`}
          >
            <Wind className="h-3.5 w-3.5 text-[#c6cfdc]" />
            Ветер
          </button>
        </div>
      </div>
    </div>
  );
}
