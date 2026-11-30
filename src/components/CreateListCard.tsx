import { Plus } from 'lucide-react';
import { iconProps } from './icon';
import './CreateListCard.css';

type CreateListCardProps = {
  onClick?: () => void;
};

export function CreateListCard({ onClick }: CreateListCardProps) {
  return (
    <button type="button" className="create-list-card" onClick={onClick}>
      <svg className="create-list-card__outline" aria-hidden="true">
        <rect x="0.75" y="0.75" rx="27.25" />
      </svg>
      <span className="create-list-card__tile">
        <Plus {...iconProps(22)} />
      </span>
      <span className="create-list-card__label text-body">create a list</span>
    </button>
  );
}
