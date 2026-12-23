import { winterAudio } from '../audio/winterAudio';

interface HiddenStarButtonProps {
  id: string;
  label: string;
  collected: boolean;
  onCollect: (id: string, label: string) => void;
  className?: string;
}

export function HiddenStarButton({ id, label, collected, onCollect, className = '' }: HiddenStarButtonProps) {
  if (collected) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        winterAudio.playStarChime();
        onCollect(id, label);
      }}
      title={`Секретная звезда: ${label}`}
      aria-label={`Собрать звезду: ${label}`}
      className={`group flex h-11 w-11 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b778] ${className}`}
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 animate-twinkle drop-shadow-[0_0_12px_rgba(237,209,154,0.95)] transition-transform duration-200 group-hover:scale-125"
      >
        <path
          d="M16 2 L19.2 12.8 L30 16 L19.2 19.2 L16 30 L12.8 19.2 L2 16 L12.8 12.8 Z"
          fill="#f5dc9f"
          stroke="#fff7e2"
          strokeWidth="0.9"
        />
      </svg>
    </button>
  );
}
