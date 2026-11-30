export type FriendId = string;

export type Friend = {
  id: FriendId;
  name: string;
  avatar: string;
};

export type Me = {
  id: string;
  name: string;
  avatar: string;
};

export type Category = 'café' | 'eats' | 'experience';

export type Dish = {
  name: string;
  photo: string;
};

export type Point = { x: number; y: number };

export type FriendGem = {
  id: string;
  name: string;
  category: Category;
  area?: string;
  distanceKm: number;
  addedAt: string;
  photo: string;
  sharedBy: FriendId;
  lovedBy: FriendId[];
  note?: string;
  visits?: number;
  dishes?: Dish[];
  vibes?: string[];
  pin: Point;
};

export type OwnGem = {
  id: string;
  name: string;
  icon: 'utensils' | 'sparkles';
  pin: Point;
};

export type GemFilter = 'all' | 'mine' | 'friends';

export type GemsResponse = {
  featuredId: string;
  friendGems: FriendGem[];
  ownGems: OwnGem[];
  counts: Record<GemFilter, number>;
};

export type SavedList = 'want' | 'been';

export type MyGem = {
  id: string;
  name: string;
  meta: string;
  photo: string;
  from: FriendId;
  quote: string;
  savedAt: string;
};

export type ListSummary = {
  count: number;
  gems: MyGem[];
};

export type UserList = {
  id: string;
  name: string;
  count: number;
  isPrivate: boolean;
  cover: string;
};

export type ListsResponse = {
  want: ListSummary;
  been: ListSummary;
  collections: UserList[];
};

export type SaveRequest = {
  gemId: string;
  list: SavedList;
  note: string;
  private: boolean;
};

export type SaveResponse = {
  list: SavedList;
  count: number;
  gems: MyGem[];
};
