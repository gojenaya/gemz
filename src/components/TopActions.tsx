import { Bell, Navigation } from 'lucide-react';
import { iconProps } from './icon';
import './TopActions.css';

type TopActionsProps = {
  onLocate?: () => void;
  onNotifications?: () => void;
};

export function TopActions({ onLocate, onNotifications }: TopActionsProps) {
  return (
    <div className="top-actions glass">
      <button type="button" className="top-actions__locate" aria-label="locate me" onClick={onLocate}>
        <Navigation {...iconProps(20)} />
      </button>
      <button type="button" className="top-actions__notifications" aria-label="notifications" onClick={onNotifications}>
        <Bell {...iconProps(20)} />
      </button>
    </div>
  );
}
