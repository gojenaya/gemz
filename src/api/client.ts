import { useEffect, useState } from 'react';
import type {
  Friend,
  FriendGem,
  GemsResponse,
  ListsResponse,
  Me,
  SaveRequest,
  SaveResponse,
} from './types';

const cache = new Map<string, unknown>();
const inflight = new Map<string, Promise<unknown>>();

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { Accept: 'application/json', ...(init?.body ? { 'Content-Type': 'application/json' } : {}) },
  });
  if (!res.ok) throw new Error(`${init?.method ?? 'GET'} ${path} failed: ${res.status}`);
  return (await res.json()) as T;
}

function get<T>(path: string): Promise<T> {
  if (cache.has(path)) return Promise.resolve(cache.get(path) as T);
  const pending = inflight.get(path);
  if (pending) return pending as Promise<T>;
  const promise = request<T>(path)
    .then((data) => {
      cache.set(path, data);
      return data;
    })
    .finally(() => inflight.delete(path));
  inflight.set(path, promise);
  return promise;
}

function peek<T>(path: string): T | undefined {
  return cache.get(path) as T | undefined;
}

export const api = {
  me: () => get<Me>('/api/me'),
  friends: () => get<Friend[]>('/api/friends'),
  gems: () => get<GemsResponse>('/api/gems'),
  gem: (id: string) => get<FriendGem>(`/api/gems/${encodeURIComponent(id)}`),
  lists: () => get<ListsResponse>('/api/lists'),

  async save(body: SaveRequest): Promise<SaveResponse> {
    const result = await request<SaveResponse>('/api/saves', { method: 'POST', body: JSON.stringify(body) });
    const lists = peek<ListsResponse>('/api/lists');
    if (lists) {
      cache.set('/api/lists', { ...lists, [result.list]: { count: result.count, gems: result.gems } });
    }
    return result;
  },
};

/** Paths for the `useApi` hook so cached responses render on the first frame. */
export const paths = {
  me: '/api/me',
  friends: '/api/friends',
  gems: '/api/gems',
  gem: (id: string) => `/api/gems/${encodeURIComponent(id)}`,
  lists: '/api/lists',
};

/**
 * Loads a GET endpoint. Returns cached data immediately when available,
 * otherwise `undefined` until the request resolves.
 */
export function useApi<T>(path: string | null): T | undefined {
  const [state, setState] = useState<{ path: string | null; data: T | undefined }>(() => ({
    path,
    data: path ? peek<T>(path) : undefined,
  }));

  useEffect(() => {
    if (!path) return;
    let alive = true;
    const cached = peek<T>(path);
    if (cached !== undefined) {
      setState({ path, data: cached });
      return;
    }
    get<T>(path).then(
      (data) => alive && setState({ path, data }),
      (err) => console.error(err),
    );
    return () => {
      alive = false;
    };
  }, [path]);

  return state.path === path ? state.data : path ? peek<T>(path) : undefined;
}
