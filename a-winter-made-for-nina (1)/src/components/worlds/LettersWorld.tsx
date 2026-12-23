import { useState } from 'react';
import { Lock, X } from 'lucide-react';
import { winterAudio } from '../../audio/winterAudio';
import { LETTERS_DATA, type LetterItem } from '../../data/lettersData';
import type { ProgressState } from '../../hooks/useWinterProgress';

interface LettersWorldProps {
  progress: ProgressState;
  onReadLetter: (id: string) => void;
}

export function LettersWorld({ progress, onReadLetter }: LettersWorldProps) {
  const [selected, setSelected] = useState<LetterItem | null>(null);

  const isUnlocked = (letter: LetterItem) => {
    if (!letter.secret) return true;
    return progress.foundKey || progress.collectedStars.length >= 5;
  };

  const openLetter = (letter: LetterItem) => {
    if (!isUnlocked(letter)) {
      winterAudio.playBell();
      setSelected(letter);
      return;
    }
    winterAudio.playPageTurn();
    onReadLetter(letter.id);
    setSelected(letter);
  };

  return (
    <div className="min-h-screen bg-[#0c0e17] pb-20 pt-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="mb-10 border-b border-[#d8b778]/20 pb-6">
          <p className="text-xs tracking-[0.2em] text-[#d8b778]">Коллекция писем</p>
          <h1 className="font-display mt-1 text-4xl font-medium text-[#fffaf2] sm:text-5xl">
            Рукописные письма для Нины
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#cfc6b4]">
            Семь конвертов, запечатанных тёмно-бордовым сургучом. Нажмите на любой конверт, чтобы сломать печать и прочитать письмо.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LETTERS_DATA.map((letter) => {
            const unlocked = isUnlocked(letter);
            const read = progress.readLetters.includes(letter.id);
            return (
              <button
                key={letter.id}
                type="button"
                onClick={() => openLetter(letter)}
                className="group relative flex min-h-[196px] flex-col justify-between overflow-hidden rounded-xl border border-[#b68e46]/45 paper-texture p-6 text-left text-[#2a1f1d] shadow-xl transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Envelope flap line */}
                <svg viewBox="0 0 320 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 h-14 w-full opacity-25">
                  <path d="M0 0 L160 56 L320 0" fill="none" stroke="#8b6944" strokeWidth="1.5" />
                </svg>

                <div className="relative z-10 flex items-center justify-between text-xs text-[#7d2236]">
                  <span>{letter.date}</span>
                  {!unlocked ? <Lock className="h-3.5 w-3.5" /> : read ? <span>прочитано</span> : null}
                </div>

                <div className="relative z-10 my-3">
                  <h2 className="font-display text-2xl font-medium leading-snug text-[#281b18]">{letter.title}</h2>
                  <p className="mt-1 text-xs text-[#6a5649]">{letter.theme}</p>
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-handwriting text-lg text-[#5c1726]">Нине</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8b778]/70 bg-[#7a1f31] font-display text-xs text-[#f3dfb3] shadow">
                    Н
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Opened Handwritten Letter View */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="paper-texture relative max-h-[88vh] w-full max-w-2xl animate-paper-reveal overflow-y-auto rounded-xl border border-[#b68e46]/65 p-8 text-[#2a1f1d] shadow-2xl sm:p-12"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Закрыть письмо"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg text-[#5c1726] hover:bg-black/5"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs tracking-[0.18em] text-[#7d2236]">{selected.date}</p>
            <h2 className="font-display mt-2 text-3xl text-[#2a1f1d] sm:text-4xl">{selected.title}</h2>

            {isUnlocked(selected) ? (
              <div className="mt-7 space-y-5 font-handwriting text-2xl leading-[1.6] text-[#352420] sm:text-[26px]">
                <p>{selected.greeting}</p>
                {selected.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <p className="pt-4 text-right text-[#5c1726]">{selected.closing}</p>
              </div>
            ) : (
              <div className="mt-6 rounded-lg border border-[#b68e46]/40 bg-white/60 p-5">
                <p className="text-sm text-[#5c4940]">{selected.unlockHint}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
