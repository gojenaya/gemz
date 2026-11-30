import { Sparkles, Utensils } from 'lucide-react';
import { iconProps } from './icon';
import './Pin.css';

export type PinType = 'friend' | 'own';
export type PinState = 'default' | 'selected';
export type PinCategoryIcon = 'utensils' | 'sparkles';

type PinProps = {
  type: PinType;
  state?: PinState;
  name: string;
  subtitle: string;
  x: number;
  y: number;
  /** Friend pins: place photo, sharer avatar and the "+n" bubble. */
  photo?: string;
  sharerAvatar?: string;
  count?: number;
  /** Own pins: category icon in the marker. */
  categoryIcon?: PinCategoryIcon;
  onClick?: () => void;
};

export function Pin({
  type,
  state = 'default',
  name,
  subtitle,
  x,
  y,
  photo,
  sharerAvatar,
  count = 0,
  categoryIcon = 'utensils',
  onClick,
}: PinProps) {
  const CategoryIcon = categoryIcon === 'sparkles' ? Sparkles : Utensils;
  return (
    <button
      type="button"
      className={['pin', `pin--${type}`, `pin--${state}`].join(' ')}
      style={{ left: x, top: y }}
      onClick={onClick}
      aria-label={`${name}, ${subtitle}`}
    >
      {type === 'friend' ? (
        <span className="pin__marker">
          <img className="pin__photo" src={photo} alt="" />
          <span className="pin__loved-by">
            <img className="pin__sharer" src={sharerAvatar} alt="" width={20} height={20} />
            {count > 0 ? <span className="pin__count">+{count}</span> : null}
          </span>
        </span>
      ) : (
        <span className="pin__marker">
          <CategoryIcon {...iconProps(15)} />
        </span>
      )}
      <span className="pin__label">
        <span className="pin__name">{name}</span>
        <span className="pin__subtitle">{subtitle}</span>
      </span>
    </button>
  );
}
