import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Connect, Plugin } from 'vite';
import type {
  FriendGem,
  GemsResponse,
  ListsResponse,
  MyGem,
  SaveRequest,
  SaveResponse,
  SavedList,
} from '../src/api/types';
import * as seed from './seed';

type Store = {
  friendGems: FriendGem[];
  lists: Record<SavedList, { count: number; gems: MyGem[] }>;
  saves: (SaveRequest & { savedAt: string })[];
};

function createStore(): Store {
  return {
    friendGems: structuredClone(seed.friendGems),
    lists: {
      want: { count: seed.listCounts.want, gems: structuredClone(seed.wantGems) },
      been: { count: seed.listCounts.been, gems: structuredClone(seed.beenGems) },
    },
    saves: [],
  };
}

const MIN_LATENCY = 250;
const MAX_LATENCY = 500;
const wait = () =>
  new Promise((resolve) => setTimeout(resolve, MIN_LATENCY + Math.random() * (MAX_LATENCY - MIN_LATENCY)));

function send(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function readBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function toMyGem(gem: FriendGem, savedAt: string): MyGem {
  const sharer = seed.friends.find((f) => f.id === gem.sharedBy);
  const firstLine = (gem.note ?? '').split('.')[0];
  return {
    id: gem.id,
    name: gem.name,
    meta: [gem.category, gem.area].filter(Boolean).join(' · '),
    photo: gem.photo,
    from: gem.sharedBy,
    quote: `${(sharer?.name ?? '').toLowerCase()} — ${firstLine}`,
    savedAt,
  };
}

function createMiddleware(): Connect.NextHandleFunction {
  const store = createStore();

  const gemsResponse = (): GemsResponse => ({
    featuredId: seed.FEATURED_GEM_ID,
    friendGems: store.friendGems,
    ownGems: seed.ownGems,
    counts: {
      all: store.friendGems.length + seed.ownGems.length,
      mine: seed.ownGems.length,
      friends: store.friendGems.length,
    },
  });

  const listsResponse = (): ListsResponse => ({
    want: store.lists.want,
    been: store.lists.been,
    collections: seed.collections,
  });

  return async (req, res, next) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (!url.pathname.startsWith('/api/')) return next();

    const path = url.pathname.replace(/\/+$/, '');
    const method = req.method ?? 'GET';

    try {
      await wait();

      if (method === 'GET' && path === '/api/me') return send(res, 200, seed.me);
      if (method === 'GET' && path === '/api/friends') return send(res, 200, seed.friends);
      if (method === 'GET' && path === '/api/gems') return send(res, 200, gemsResponse());
      if (method === 'GET' && path === '/api/lists') return send(res, 200, listsResponse());

      const gemMatch = path.match(/^\/api\/gems\/([^/]+)$/);
      if (method === 'GET' && gemMatch) {
        const id = decodeURIComponent(gemMatch[1]);
        const gem = store.friendGems.find((g) => g.id === id);
        return gem ? send(res, 200, gem) : send(res, 404, { error: `unknown gem ${id}` });
      }

      if (method === 'POST' && path === '/api/saves') {
        const body = (await readBody(req)) as Partial<SaveRequest>;
        const gem = store.friendGems.find((g) => g.id === body.gemId);
        if (!gem) return send(res, 404, { error: `unknown gem ${body.gemId}` });
        if (body.list !== 'want' && body.list !== 'been') return send(res, 400, { error: 'list must be want or been' });

        const savedAt = new Date().toISOString();
        const target = store.lists[body.list];
        const alreadyThere = target.gems.some((g) => g.id === gem.id);
        target.gems = [toMyGem(gem, savedAt), ...target.gems.filter((g) => g.id !== gem.id)];
        if (!alreadyThere) target.count += 1;
        store.saves.push({
          gemId: gem.id,
          list: body.list,
          note: body.note ?? '',
          private: body.private ?? true,
          savedAt,
        });

        const response: SaveResponse = { list: body.list, count: target.count, gems: target.gems };
        return send(res, 201, response);
      }

      return send(res, 404, { error: `no route for ${method} ${path}` });
    } catch (err) {
      return send(res, 500, { error: String(err) });
    }
  };
}

/** In-memory mock backend for gemz, served under /api by both `vite` and `vite preview`. */
export function mockApi(): Plugin {
  return {
    name: 'gemz-mock-api',
    configureServer(server) {
      server.middlewares.use(createMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(createMiddleware());
    },
  };
}
