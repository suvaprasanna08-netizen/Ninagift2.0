export const SCENE_IMAGES = {
  arrival: '/src/assets/images/arrival_moscow_night_1798047084575.jpg',
  village: '/src/assets/images/christmas_village_scene_1798047087832.jpg',
  palace: '/src/assets/images/christmas_palace_grand_hall_1798047086253.jpg',
  garden: '/src/assets/images/eternal_flower_garden_1798047085638.jpg',
  presents: '/src/assets/images/room_of_presents_1798047088111.jpg',
  observatory: '/src/assets/images/new_year_observatory_1798047088915.jpg',
} as const;

export type WorldId =
  | 'arrival'
  | 'village'
  | 'palace'
  | 'little-things'
  | 'garden'
  | 'presents'
  | 'activities'
  | 'letters'
  | 'observatory'
  | 'christmas';

export type PalaceRoomId =
  | 'grand-hall'
  | 'living-room'
  | 'chocolate-room'
  | 'music-room'
  | 'library'
  | 'gift-room'
  | 'balcony';

export interface HiddenStarDef {
  id: string;
  label: string;
  world: WorldId;
  hint: string;
}

export const HIDDEN_STARS: HiddenStarDef[] = [
  { id: 'star-arrival', label: 'Звезда прибытия', world: 'arrival', hint: 'Скрывается у огней зимней Москвы рядом с подарком' },
  { id: 'star-village', label: 'Звезда деревни', world: 'village', hint: 'Мерцает над деревянным мостиком и замёрзшим озером' },
  { id: 'star-hall', label: 'Звезда зала', world: 'palace', hint: 'На ветвях огромной ёлки в Большом зале дворца' },
  { id: 'star-hearth', label: 'Звезда камина', world: 'palace', hint: 'Греется рядом со спящим котёнком в Уютной гостиной' },
  { id: 'star-library', label: 'Звезда библиотеки', world: 'palace', hint: 'Прячется среди старых книг в Тайной библиотеке' },
  { id: 'star-little', label: 'Звезда мелочей', world: 'little-things', hint: 'Спряталась рядом с маленьким домиком в комнате уюта' },
  { id: 'star-garden', label: 'Звезда сада', world: 'garden', hint: 'Дремлет среди белых лилий у замёрзшего фонтана' },
  { id: 'star-presents', label: 'Звезда подарков', world: 'presents', hint: 'Мерцает над полкой с бордовыми коробками' },
  { id: 'star-puzzle', label: 'Звезда терпения', world: 'activities', hint: 'Награда за собранную зимнюю мозаику в разделе занятий' },
  { id: 'star-observatory', label: 'Полярная звезда', world: 'observatory', hint: 'Открывается в телескопе Новогодней обсерватории' },
];
