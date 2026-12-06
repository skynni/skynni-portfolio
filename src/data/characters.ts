// Dane postaci dubbingowych
export interface VideoClip {
  type: 'youtube' | 'tiktok';
  id: string;
  label?: string;
}

export interface Character {
  id: string;
  name: string;
  source: string;
  badge: 'fan' | 'official';
  badgeLabel: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  audioId: string;
  audioSrc: string;
  videos?: VideoClip[];
}

export const characters: Character[] = [
  {
    id: 'char-mujoob',
    name: 'Mujoob',
    source: 'Adventures of Quilbert Quail',
    badge: 'official',
    badgeLabel: 'Oficjalny',
    imageSrc: '/assets/images/characters/mujoob.webp',
    imageWidth: 800,
    imageHeight: 450,
    audioId: 'audio-mujoob',
    audioSrc: '/assets/audio/dubbing/mujoob.mp3',
    videos: [{ type: 'youtube', id: '1HQsZm9FxkU' }],
  },
  {
    id: 'char-nedward',
    name: 'Nedward',
    source: 'Office Place',
    badge: 'official',
    badgeLabel: 'Oficjalny',
    imageSrc: '/assets/images/characters/nedward.webp',
    imageWidth: 484,
    imageHeight: 416,
    audioId: 'audio-nedward',
    audioSrc: '/assets/audio/dubbing/nedward.mp3',
    videos: [{ type: 'youtube', id: 'YI0RFfaQoes' }],
  },
  {
    id: 'char-norfeusz',
    name: 'Morpheus',
    source: 'Sunny Side Down',
    badge: 'official',
    badgeLabel: 'Oficjalny',
    imageSrc: '/assets/images/characters/norfeusz2.webp',
    imageWidth: 504,
    imageHeight: 450,
    audioId: 'audio-norfeusz',
    audioSrc: '/assets/audio/dubbing/morpheus.mp3',
    videos: [{ type: 'youtube', id: 'b7K3FnTbl2Q' }],
  },
  {
    id: 'char-gojo',
    name: 'Gojo Satoru',
    source: 'Jujutsu Kaisen',
    badge: 'fan',
    badgeLabel: 'Fanowski',
    imageSrc: '/assets/images/characters/gojo.webp',
    imageWidth: 347,
    imageHeight: 497,
    audioId: 'audio-gojo',
    audioSrc: '/assets/audio/dubbing/gojo.mp3',
    videos: [
      { type: 'youtube', id: 'DyOUaGDTsKU', label: 'Part 1' },
      { type: 'youtube', id: 'brbcpU6WcRk', label: 'Part 2' },
    ],
  },
  {
    id: 'char-morrison',
    name: 'Morrison',
    source: 'Devil May Cry',
    badge: 'fan',
    badgeLabel: 'Fanowski',
    imageSrc: '/assets/images/characters/morrison.webp',
    imageWidth: 355,
    imageHeight: 418,
    audioId: 'audio-morrison',
    audioSrc: '/assets/audio/dubbing/morrison.mp3',
    videos: [{ type: 'youtube', id: 'TKFx0FZtH-0' }],
  },
  {
    id: 'char-valentino',
    name: 'Valentino',
    source: 'Hazbin Hotel',
    badge: 'fan',
    badgeLabel: 'Fanowski',
    imageSrc: '/assets/images/characters/valentino2.webp',
    imageWidth: 800,
    imageHeight: 696,
    audioId: 'audio-valentino',
    audioSrc: '/assets/audio/dubbing/valentino.mp3',
    videos: [
      { type: 'youtube', id: '-MjS9PWLr-M' },
      { type: 'tiktok', id: '7583728825956060438' },
    ],
  },
  {
    id: 'char-mordecai',
    name: 'Mordecai',
    source: 'Lackadaisy',
    badge: 'fan',
    badgeLabel: 'Fanowski',
    imageSrc: '/assets/images/characters/mordecai2.webp',
    imageWidth: 350,
    imageHeight: 392,
    audioId: 'audio-mordecai',
    audioSrc: '/assets/audio/dubbing/mordecai.mp3',
    videos: [{ type: 'youtube', id: 'aoeAhg-DvZU' }],
  },
  {
    id: 'char-tails',
    name: 'Tails',
    source: 'Sonic the Hedgehog',
    badge: 'fan',
    badgeLabel: 'Fanowski',
    imageSrc: '/assets/images/characters/tails.webp',
    imageWidth: 212,
    imageHeight: 177,
    audioId: 'audio-tails',
    audioSrc: '/assets/audio/dubbing/tails.mp3',
    videos: [{ type: 'youtube', id: '2y0xoPQxdEQ' }],
  },
];
