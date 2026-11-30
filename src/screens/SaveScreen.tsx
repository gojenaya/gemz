import { useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { CreateListCard } from '../components/CreateListCard';
import { IconButton } from '../components/IconButton';
import { ListCard } from '../components/ListCard';
import { NoteCard } from '../components/NoteCard';
import { SegmentedToggle } from '../components/SegmentedToggle';
import { StatusBar } from '../components/StatusBar';
import { TopNav } from '../components/TopNav';
import { iconProps } from '../components/icon';
import { paths, useApi } from '../api/client';
import type { FriendGem, ListsResponse, SavedList } from '../api/types';
import { useSession } from '../lib/gems';
import './SaveScreen.css';

export type SaveDraft = {
  list: SavedList;
  note: string;
  onlyMe: boolean;
};

type SaveScreenProps = {
  gemId: string;
  onClose: () => void;
  onSave: (gem: FriendGem, draft: SaveDraft) => Promise<void>;
};

export function SaveScreen({ gemId, onClose, onSave }: SaveScreenProps) {
  const gem = useApi<FriendGem>(paths.gem(gemId));
  const lists = useApi<ListsResponse>(paths.lists);
  if (!gem || !lists) {
    return (
      <div className="screen save-screen">
        <div className="sky-wash" style={{ height: 500 }} />
        <StatusBar />
        <header className="screen-header">
          <TopNav right={<IconButton icon={X} label="close" variant="glass" onClick={onClose} />} />
        </header>
      </div>
    );
  }
  return <SaveForm gem={gem} lists={lists} onClose={onClose} onSave={onSave} />;
}

type SaveFormProps = Omit<SaveScreenProps, 'gemId'> & { gem: FriendGem; lists: ListsResponse };

function SaveForm({ gem, lists, onClose, onSave }: SaveFormProps) {
  const { me } = useSession();
  const [list, setList] = useState<SavedList>(gem.visits ? 'been' : 'want');
  const [onlyMe, setOnlyMe] = useState(true);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [checkedLists, setCheckedLists] = useState<string[]>([]);

  const submit = async () => {
    if (saving) return;
    setSaving(true);
    try {
      await onSave(gem, { list, note, onlyMe });
    } catch (err) {
      console.error(err);
      setSaving(false);
    }
  };

  const toggleList = (id: string) =>
    setCheckedLists((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  return (
    <div className="screen save-screen content-in">
      <div className="sky-wash" style={{ height: 500 }} />
      <StatusBar />
      <header className="screen-header">
        <TopNav title={gem.name} right={<IconButton icon={X} label="close" variant="glass" onClick={onClose} />} />
      </header>

      <main className="save-screen__body">
        <SegmentedToggle
          counts={false}
          selected={list === 'want' ? 'first' : 'second'}
          onChange={(s) => setList(s === 'first' ? 'want' : 'been')}
        />
        <NoteCard avatar={me.avatar} onlyMe={onlyMe} onOnlyMeChange={setOnlyMe} note={note} onNoteChange={setNote} />

        <div className="save-screen__lists-header">
          <h2 className="text-subhead">add to a list</h2>
          <IconButton icon={Plus} label="new list" size={32} variant="glass" />
        </div>
        <div className="save-screen__lists">
          {lists.collections.map((l) => (
            <ListCard
              key={l.id}
              name={l.name}
              count={`${l.count} gems`}
              isPrivate={l.isPrivate}
              cover={l.cover}
              checked={checkedLists.includes(l.id)}
              onClick={() => toggleList(l.id)}
            />
          ))}
          <CreateListCard />
        </div>
      </main>

      <button type="button" className="save-screen__submit" aria-busy={saving} disabled={saving} onClick={submit}>
        <Check {...iconProps(20)} />
        <span className="save-screen__submit-label">save gem</span>
      </button>
    </div>
  );
}
