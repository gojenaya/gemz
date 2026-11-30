import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { api, paths, useApi } from './api/client';
import type { Friend, FriendGem, GemsResponse, Me } from './api/types';
import { SessionContext, indexFriends, type Session } from './lib/gems';
import { GemDetailScreen } from './screens/GemDetailScreen';
import { MapScreen } from './screens/MapScreen';
import { MyGemsScreen, type JustSaved } from './screens/MyGemsScreen';
import { SaveScreen, type SaveDraft } from './screens/SaveScreen';

type Route = 'map' | 'detail' | 'save' | 'mygems';
const ROUTES: Route[] = ['map', 'detail', 'save', 'mygems'];

type Transition = 'push' | 'pop' | 'up' | 'down' | 'done' | 'fade';

const TRANSITIONS: Partial<Record<`${Route}>${Route}`, Transition>> = {
  'map>detail': 'push',
  'detail>map': 'pop',
  'detail>save': 'up',
  'save>detail': 'down',
  'save>mygems': 'done',
  'mygems>save': 'up',
  'mygems>map': 'pop',
  'map>mygems': 'push',
};

const TRANSITION_MS = 340;

function readRoute(): Route {
  const hash = window.location.hash.replace('#', '') as Route;
  return ROUTES.includes(hash) ? hash : 'map';
}

type View = {
  current: Route;
  previous: Route | null;
  transition: Transition | null;
  seq: number;
};

export default function App() {
  const me = useApi<Me>(paths.me);
  const friends = useApi<Friend[]>(paths.friends);
  const gems = useApi<GemsResponse>(paths.gems);

  const [view, setView] = useState<View>(() => ({ current: readRoute(), previous: null, transition: null, seq: 0 }));
  const [gemId, setGemId] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState<(JustSaved & { seq: number }) | null>(null);
  const saveSeq = useRef(0);

  useEffect(() => {
    const onHash = () => {
      const next = readRoute();
      setView((v) =>
        v.current === next
          ? v
          : {
              current: next,
              previous: v.current,
              transition: TRANSITIONS[`${v.current}>${next}`] ?? 'fade',
              seq: v.seq + 1,
            },
      );
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!view.previous) return;
    const seq = view.seq;
    const timer = window.setTimeout(
      () => setView((v) => (v.seq === seq ? { ...v, previous: null, transition: null } : v)),
      TRANSITION_MS,
    );
    return () => window.clearTimeout(timer);
  }, [view.previous, view.seq]);

  useEffect(() => {
    if (gems) void api.lists().catch(() => undefined);
  }, [gems]);

  const session = useMemo<Session | null>(
    () => (me && friends ? { me, friends: indexFriends(friends) } : null),
    [me, friends],
  );

  const go = (next: Route) => {
    window.location.hash = next;
  };

  const activeGemId = gemId ?? gems?.featuredId ?? null;

  const openGem = (id: string) => {
    setGemId(id);
    go('detail');
  };

  const saveGem = async (gem: FriendGem, draft: SaveDraft) => {
    await api.save({ gemId: gem.id, list: draft.list, note: draft.note, private: draft.onlyMe });
    saveSeq.current += 1;
    setJustSaved({ gemId: gem.id, list: draft.list, seq: saveSeq.current });
    go('mygems');
  };

  const renderRoute = (route: Route): ReactNode => {
    if (!activeGemId) return null;
    switch (route) {
      case 'map':
        return <MapScreen onOpenGem={openGem} />;
      case 'detail':
        return <GemDetailScreen gemId={activeGemId} onBack={() => go('map')} onSave={() => go('save')} />;
      case 'save':
        return <SaveScreen gemId={activeGemId} onClose={() => go('detail')} onSave={saveGem} />;
      case 'mygems':
        return (
          <MyGemsScreen
            key={justSaved ? `saved-${justSaved.seq}` : 'plain'}
            justSaved={justSaved}
            onBack={() => go('map')}
          />
        );
    }
  };

  const layers: { route: Route; role: 'enter' | 'exit' | null }[] = view.previous
    ? [
        { route: view.previous, role: 'exit' },
        { route: view.current, role: 'enter' },
      ]
    : [{ route: view.current, role: null }];

  return (
    <div className="stage">
      <div className="phone">
        {session && gems ? (
          <SessionContext.Provider value={session}>
            {layers.map(({ route, role }) => (
              <div
                key={route}
                className={['layer', role && view.transition ? `layer--animating layer--${view.transition}-${role}` : '']
                  .filter(Boolean)
                  .join(' ')}
                aria-hidden={role === 'exit' ? true : undefined}
              >
                {renderRoute(route)}
              </div>
            ))}
          </SessionContext.Provider>
        ) : null}
      </div>
    </div>
  );
}
