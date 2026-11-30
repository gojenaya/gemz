import type { ReactNode } from 'react';
import { Map as MapIcon, Plus, Search, Users } from 'lucide-react';
import { useSession } from '../lib/gems';
import { Avatar } from './Avatar';
import { iconProps } from './icon';
import './BottomNav.css';

export type BottomNavTab = 'friends' | 'map' | 'search' | 'me';

type BottomNavProps = {
  active: BottomNavTab;
  onNavigate?: (tab: BottomNavTab) => void;
  onAdd?: () => void;
};

export function BottomNav({ active, onNavigate, onAdd }: BottomNavProps) {
  const { me } = useSession();
  const tab = (id: BottomNavTab, label: string, content: ReactNode) => (
    <button
      type="button"
      aria-label={label}
      aria-current={active === id ? 'page' : undefined}
      className={['bottom-nav__tab', active === id ? 'is-active' : ''].filter(Boolean).join(' ')}
      onClick={() => onNavigate?.(id)}
    >
      {content}
    </button>
  );
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav__bar glass">
        {tab('friends', 'friends', <Users {...iconProps(22)} />)}
        {tab('map', 'map', <MapIcon {...iconProps(22)} />)}
        {tab('search', 'search', <Search {...iconProps(22)} />)}
        {tab('me', 'me', <Avatar src={me.avatar} size={30} />)}
      </div>
      <button type="button" className="bottom-nav__add glass" aria-label="add a gem" onClick={onAdd}>
        <Plus {...iconProps(26)} />
      </button>
    </nav>
  );
}
