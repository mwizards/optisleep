export interface UGCMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  author: string;
  caption?: string;
  verified?: boolean;
  platform?: 'instagram' | 'tiktok' | 'youtube' | 'facebook';
}

export const ugcMedia: UGCMedia[] = [
  {
    id: '1',
    type: 'image',
    url: '/optisleep-hero.jpg',
    author: '@maria_sleep',
    caption: 'În sfârșit dorm toată noaptea! 💤',
    verified: true,
    platform: 'instagram',
  },
  {
    id: '2',
    type: 'video',
    url: '/optisleep-bottle.jpg',
    thumbnail: '/optisleep-bottle.jpg',
    author: '@andrei_fitness',
    caption: 'Recuperare perfectă! 🏋️‍♂️',
    verified: true,
    platform: 'tiktok',
  },
  {
    id: '3',
    type: 'image',
    url: '/optisleep-hero.jpg',
    author: '@elena_wellness',
    caption: 'Gustul e delicios! 🍇',
    verified: true,
    platform: 'instagram',
  },
  {
    id: '4',
    type: 'image',
    url: '/optisleep-bottle.jpg',
    author: '@mihai_health',
    caption: 'Recomandat! Rezultate în 7 zile 🌟',
    verified: true,
    platform: 'instagram',
  },
  {
    id: '5',
    type: 'video',
    url: '/optisleep-hero.jpg',
    thumbnail: '/optisleep-hero.jpg',
    author: '@ioana_sleep',
    caption: 'Ritual de seară favorit ✨',
    verified: true,
    platform: 'tiktok',
  },
  {
    id: '6',
    type: 'image',
    url: '/optisleep-bottle.jpg',
    author: '@cristian_zen',
    caption: 'Somn profund fără dependență 🌙',
    verified: true,
    platform: 'instagram',
  },
];
