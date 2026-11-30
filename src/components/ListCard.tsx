import { Lock } from 'lucide-react';
import { Check } from './Check';
import { iconProps } from './icon';
import './ListCard.css';

type ListCardProps = {
  name: string;
  count: string;
  isPrivate?: boolean;
  cover: string;
  checked?: boolean;
  onClick?: () => void;
};

export function ListCard({ name, count, isPrivate = true, cover, checked = false, onClick }: ListCardProps) {
  return (
    <button type="button" className="list-card" aria-pressed={checked} onClick={onClick}>
      <img className="list-card__cover" src={cover} alt="" width={96} height={96} />
      <span className="list-card__text">
        {isPrivate ? (
          <span className="list-card__private">
            <Lock {...iconProps(12)} />
            <span className="text-caption">private</span>
          </span>
        ) : null}
        <span className="list-card__name text-subhead">{name}</span>
        <span className="list-card__count text-aside">{count}</span>
      </span>
      <Check on={checked} />
    </button>
  );
}
