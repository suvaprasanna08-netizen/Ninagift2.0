import { useCallback, useEffect, useState } from 'react';

export interface SavedLantern {
  id: string;
  wish: string;
  createdAt: string;
}

export interface SavedChocolateBox {
  bonbons: string[];
  ribbon: string;
  note: string;
}

export interface SavedBouquet {
  flowers: string[];
  wrap: string;
  ribbon: string;
}

export interface ProgressState {
  giftOpened: boolean;
  collectedStars: string[];
  openedPresents: string[];
  openedCalendarDoors: number[];
  readLetters: string[];
  discoveredConstellations: string[];
  foundKey: boolean;
  foundLakeMessage: boolean;
  foundSecretGarden: boolean;
  puzzleSolved: boolean;
  lanterns: SavedLantern[];
  chocolateBox: SavedChocolateBox | null;
  bouquet: SavedBouquet | null;
  discoveredSecretsCount?: number;
}

const STORAGE_KEY = 'nina_winter_universe_2026_2027';

const DEFAULT_PROGRESS: ProgressState = {
  giftOpened: false,
  collectedStars: [],
  openedPresents: [],
  openedCalendarDoors: [],
  readLetters: [],
  discoveredConstellations: [],
  foundKey: false,
  foundLakeMessage: false,
  foundSecretGarden: false,
  puzzleSolved: false,
  lanterns: [],
  chocolateBox: null,
  bouquet: null,
};

function loadProgress(): ProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useWinterProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3600);
  }, []);

  const markGiftOpened = useCallback(() => {
    setProgress((p) => (p.giftOpened ? p : { ...p, giftOpened: true }));
  }, []);

  const collectStar = useCallback(
    (starId: string, label?: string) => {
      setProgress((p) => {
        if (p.collectedStars.includes(starId)) return p;
        const next = [...p.collectedStars, starId];
        showToast(label ? `Найдена звезда: ${label} (${next.length}/10)` : `Найдена звезда (${next.length}/10)`);
        return { ...p, collectedStars: next };
      });
    },
    [showToast]
  );

  const openPresent = useCallback((presentId: string) => {
    setProgress((p) =>
      p.openedPresents.includes(presentId) ? p : { ...p, openedPresents: [...p.openedPresents, presentId] }
    );
  }, []);

  const openCalendarDoor = useCallback((day: number) => {
    setProgress((p) =>
      p.openedCalendarDoors.includes(day) ? p : { ...p, openedCalendarDoors: [...p.openedCalendarDoors, day] }
    );
  }, []);

  const markLetterRead = useCallback((id: string) => {
    setProgress((p) => (p.readLetters.includes(id) ? p : { ...p, readLetters: [...p.readLetters, id] }));
  }, []);

  const discoverConstellation = useCallback(
    (id: string, name: string) => {
      setProgress((p) => {
        if (p.discoveredConstellations.includes(id)) return p;
        showToast(`Открыто созвездие: ${name}`);
        return { ...p, discoveredConstellations: [...p.discoveredConstellations, id] };
      });
    },
    [showToast]
  );

  const setFoundKey = useCallback(() => {
    setProgress((p) => {
      if (p.foundKey) return p;
      showToast('Вы нашли загадочный сияющий ключ!');
      return { ...p, foundKey: true };
    });
  }, [showToast]);

  const setFoundLakeMessage = useCallback(() => {
    setProgress((p) => {
      if (p.foundLakeMessage) return p;
      showToast('Открыто тайное послание подо льдом озера');
      return { ...p, foundLakeMessage: true };
    });
  }, [showToast]);

  const setFoundSecretGarden = useCallback(() => {
    setProgress((p) => {
      if (p.foundSecretGarden) return p;
      showToast('Обнаружена потайная комната за книжным шкафом');
      return { ...p, foundSecretGarden: true };
    });
  }, [showToast]);

  const setPuzzleSolved = useCallback(() => {
    setProgress((p) => (p.puzzleSolved ? p : { ...p, puzzleSolved: true }));
  }, []);

  const addLantern = useCallback((wish: string) => {
    const lantern: SavedLantern = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      wish,
      createdAt: new Date().toLocaleDateString('ru-RU'),
    };
    setProgress((p) => ({ ...p, lanterns: [lantern, ...p.lanterns].slice(0, 24) }));
  }, []);

  const saveChocolateBox = useCallback(
    (box: SavedChocolateBox) => {
      setProgress((p) => ({ ...p, chocolateBox: box }));
      showToast('Шоколадная коробка для Нины сохранена');
    },
    [showToast]
  );

  const saveBouquet = useCallback(
    (bouquet: SavedBouquet) => {
      setProgress((p) => ({ ...p, bouquet }));
      showToast('Ваш букет сохранён в зимнем саду');
    },
    [showToast]
  );

  return {
    progress,
    toast,
    showToast,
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
  };
}
