import { createContext, useContext } from 'react';
import type { Friend, FriendGem, Me } from '../api/types';

export type FriendsById = Record<string, Friend>;

export type Session = {
  me: Me;
  friends: FriendsById;
};

export const SessionContext = createContext<Session | null>(null);

export function useSession(): Session {
  const session = useContext(SessionContext);
  if (!session) throw new Error('useSession must be used inside SessionContext');
  return session;
}

export function indexFriends(list: Friend[]): FriendsById {
  return Object.fromEntries(list.map((f) => [f.id, f]));
}

/** Map pin / card line: "noor + 3 loved it", or "sam loved it" when nobody else did. */
export function lovedItLabel(gem: FriendGem, friends: FriendsById): string {
  const sharer = friends[gem.sharedBy].name.toLowerCase();
  const others = othersCount(gem);
  return others === 0 ? `${sharer} loved it` : `${sharer} + ${others} loved it`;
}

export function othersCount(gem: FriendGem): number {
  return gem.lovedBy.filter((id) => id !== gem.sharedBy).length;
}
