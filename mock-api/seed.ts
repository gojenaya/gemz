import type { Friend, FriendGem, Me, MyGem, OwnGem, UserList } from '../src/api/types';

/** Reference date for the demo so "added 2 days ago" etc. stay stable. */
const TODAY = '2026-11-29';

function daysAgo(days: number, hour = 12): string {
  const d = new Date(`${TODAY}T${String(hour).padStart(2, '0')}:00:00Z`);
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString();
}

export const me: Me = { id: 'me', name: 'me', avatar: '/photos/avatar-me.jpg' };

export const friends: Friend[] = [
  { id: 'noor', name: 'Noor', avatar: '/photos/avatar-maya.jpg' },
  { id: 'karim', name: 'Karim', avatar: '/photos/avatar-omar.jpg' },
  { id: 'lina', name: 'Lina', avatar: '/photos/avatar-zara.jpg' },
  { id: 'sam', name: 'Sam', avatar: '/photos/avatar-leo.jpg' },
];

export const FEATURED_GEM_ID = 'zaatar-ember';

export const friendGems: FriendGem[] = [
  {
    id: 'drift-coffee',
    name: 'Drift Coffee',
    category: 'café',
    area: 'jumeirah 1',
    distanceKm: 0.6,
    addedAt: daysAgo(4, 9),
    photo: '/photos/place-bean.jpg',
    sharedBy: 'lina',
    lovedBy: ['lina', 'noor'],
    note: 'best cortado on beach road. go before 10, it gets loud after.',
    visits: 6,
    dishes: [
      { name: 'Iced rose latte', photo: '/photos/dish-lemonade.jpg' },
      { name: 'Halloumi wrap', photo: '/photos/dish-lamb.jpg' },
    ],
    vibes: ['quiet', 'laptop friendly'],
    pin: { x: 24, y: 222 },
  },
  {
    id: 'zaatar-ember',
    name: 'Zaatar & Ember',
    category: 'eats',
    area: 'al wasl',
    distanceKm: 2.3,
    addedAt: daysAgo(0, 19),
    photo: '/photos/place-saffron.jpg',
    sharedBy: 'noor',
    lovedBy: ['noor', 'karim', 'lina', 'sam'],
    note: 'sit on the terrace after 9. the kofta flatbread is the move, and ask for extra zaatar on the fries.',
    visits: 4,
    dishes: [
      { name: 'Lamb kofta flatbread', photo: '/photos/dish-lamb.jpg' },
      { name: 'Zaatar fries', photo: '/photos/dish-fries.jpg' },
      { name: 'Mint lemonade', photo: '/photos/dish-lemonade.jpg' },
    ],
    vibes: ['terrace', 'lively', 'late night'],
    pin: { x: 150, y: 136 },
  },
  {
    id: 'inkwell-books',
    name: 'Inkwell Books',
    category: 'experience',
    area: 'alserkal avenue',
    distanceKm: 3.1,
    addedAt: daysAgo(6, 15),
    photo: '/photos/place-paper.jpg',
    sharedBy: 'sam',
    lovedBy: ['sam'],
    note: 'secondhand arabic poetry upstairs. they do a reading night every second friday.',
    visits: 2,
    dishes: [{ name: 'Iced karak', photo: '/photos/dish-lemonade.jpg' }],
    vibes: ['quiet', 'rainy day'],
    pin: { x: 196, y: 300 },
  },
  {
    id: 'sunset-paddle',
    name: 'Sunset Paddle Club, Kite Beach',
    category: 'experience',
    area: 'umm suqeim',
    distanceKm: 3.8,
    addedAt: daysAgo(1, 8),
    photo: '/photos/place-kite.jpg',
    sharedBy: 'karim',
    lovedBy: ['karim', 'lina'],
    note: 'book the 6am slot. the water is glass and the burj al arab lights up behind you.',
    visits: 3,
    dishes: [
      { name: 'Watermelon juice', photo: '/photos/dish-lemonade.jpg' },
      { name: 'Truffle fries', photo: '/photos/dish-fries.jpg' },
    ],
    vibes: ['early', 'outdoors'],
    pin: { x: 20, y: 402 },
  },
  {
    id: 'hanoi-lane',
    name: 'Hanoi Lane',
    category: 'eats',
    area: 'al satwa',
    distanceKm: 1.4,
    addedAt: daysAgo(3, 20),
    photo: '/photos/place-noodle.jpg',
    sharedBy: 'karim',
    lovedBy: ['karim', 'noor', 'sam'],
    note: 'tiny place, always a queue. the lemongrass chicken is worth the wait.',
    visits: 5,
    dishes: [
      { name: 'Lemongrass chicken', photo: '/photos/dish-lamb.jpg' },
      { name: 'Crispy spring rolls', photo: '/photos/dish-fries.jpg' },
    ],
    vibes: ['casual', 'cheap eats'],
    pin: { x: 204, y: 212 },
  },
];

export const ownGems: OwnGem[] = [
  { id: 'mochi-bar', name: 'Mochi Bar', icon: 'utensils', pin: { x: 28, y: 146 } },
  { id: 'taqueria-sol', name: 'Taqueria Sol', icon: 'utensils', pin: { x: 252, y: 362 } },
  { id: 'wax-lab', name: 'Wax Lab', icon: 'sparkles', pin: { x: 290, y: 420 } },
];

export const listCounts = { want: 17, been: 41 };

export const wantGems: MyGem[] = [
  {
    id: 'kinto-ramen',
    name: 'Kinto Ramen',
    meta: 'eats · business bay',
    photo: '/photos/place-noodle.jpg',
    from: 'sam',
    quote: 'sam — the tantan ramen, extra chilli',
    savedAt: daysAgo(5),
  },
  {
    id: 'glow-skate',
    name: 'Glow Skate Night',
    meta: 'experience · al quoz',
    photo: '/photos/place-roller.jpg',
    from: 'lina',
    quote: 'lina — fridays, and bring thick socks',
    savedAt: daysAgo(9),
  },
];

export const beenGems: MyGem[] = [
  {
    id: 'lantern-books',
    name: 'Lantern Book Café',
    meta: 'café · al barsha',
    photo: '/photos/place-paper.jpg',
    from: 'noor',
    quote: 'noor — get the window seat',
    savedAt: daysAgo(12),
  },
  {
    id: 'la-mer-sunset',
    name: 'La Mer Sunset Walk',
    meta: 'experience · jumeirah 1',
    photo: '/photos/place-kite.jpg',
    from: 'karim',
    quote: 'karim — go at golden hour',
    savedAt: daysAgo(20),
  },
];

export const collections: UserList[] = [
  { id: 'weekend-plans', name: 'weekend plans', count: 7, isPrivate: true, cover: '/photos/place-kite.jpg' },
];
