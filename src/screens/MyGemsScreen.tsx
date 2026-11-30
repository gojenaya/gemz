import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { GemRow } from '../components/GemRow';
import { IconButton } from '../components/IconButton';
import { SegmentedToggle } from '../components/SegmentedToggle';
import { StatusBar } from '../components/StatusBar';
import { Toast } from '../components/Toast';
import { TopNav } from '../components/TopNav';
import { paths, useApi } from '../api/client';
import type { ListsResponse, SavedList } from '../api/types';
import { useSession } from '../lib/gems';
import './MyGemsScreen.css';

export type JustSaved = {
  gemId: string;
  list: SavedList;
};

type MyGemsScreenProps = {
  justSaved: JustSaved | null;
  onBack: () => void;
};

const LIST_LABEL: Record<SavedList, string> = { want: 'want to go', been: 'been' };
const TOAST_VISIBLE_MS = 3000;
const TOAST_EXIT_MS = 180;

type ToastPhase = 'hidden' | 'shown' | 'leaving';

export function MyGemsScreen({ justSaved, onBack }: MyGemsScreenProps) {
  const { friends } = useSession();
  const lists = useApi<ListsResponse>(paths.lists);
  const [list, setList] = useState<SavedList>(justSaved?.list ?? 'want');
  const [toast, setToast] = useState<ToastPhase>(justSaved ? 'shown' : 'hidden');

  useEffect(() => {
    if (!justSaved) return;
    const leave = window.setTimeout(() => setToast('leaving'), TOAST_VISIBLE_MS);
    const hide = window.setTimeout(() => setToast('hidden'), TOAST_VISIBLE_MS + TOAST_EXIT_MS);
    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(hide);
    };
  }, [justSaved]);

  const gems = lists?.[list].gems ?? [];

  return (
    <div className="screen my-gems">
      <div className="sky-wash" style={{ height: 360 }} />
      <StatusBar />
      <header className="screen-header">
        <TopNav title="my gems" left={<IconButton icon={ArrowLeft} label="back" variant="glass" onClick={onBack} />} />
      </header>

      {lists ? (
        <main className="my-gems__body content-in">
          <SegmentedToggle
            firstCount={lists.want.count}
            secondCount={lists.been.count}
            selected={list === 'want' ? 'first' : 'second'}
            onChange={(s) => setList(s === 'first' ? 'want' : 'been')}
          />
          <div className="my-gems__list">
            {gems.map((g, i) => {
              const isNew = i === 0 && justSaved?.list === list && justSaved.gemId === g.id;
              const from = friends[g.from];
              return (
                <GemRow
                  key={g.id}
                  isNew={isNew}
                  name={g.name}
                  meta={g.meta}
                  from={isNew ? `from ${from.name} · just now` : `from ${from.name}`}
                  avatar={from.avatar}
                  photo={g.photo}
                  quote={g.quote}
                />
              );
            })}
          </div>
        </main>
      ) : null}

      {justSaved && toast !== 'hidden' ? (
        <div className="my-gems__toast">
          <Toast
            className="my-gems__toast-pill"
            message={`saved to ${LIST_LABEL[justSaved.list]}`}
            leaving={toast === 'leaving'}
          />
        </div>
      ) : null}

      <div className="my-gems__nav">
        <BottomNav active="me" />
      </div>
    </div>
  );
}
