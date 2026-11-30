import { ChevronDown, type LucideIcon } from 'lucide-react';
import { iconProps } from './icon';
import './Chip.css';

export type ChipState = 'default' | 'selected';

type ChipProps = {
  label: string;
  state?: ChipState;
  icon?: LucideIcon;
  leadingIcon?: boolean;
  trailingChevron?: boolean;
  onClick?: () => void;
};

export function Chip({ label, state = 'default', icon: Icon, leadingIcon = true, trailingChevron = false, onClick }: ChipProps) {
  return (
    <button
      type="button"
      className={['chip', `chip--${state}`, state === 'default' ? 'glass' : ''].filter(Boolean).join(' ')}
      aria-pressed={state === 'selected'}
      onClick={onClick}
    >
      {leadingIcon && Icon ? <Icon {...iconProps(14)} /> : null}
      <span className="chip__label">{label}</span>
      {trailingChevron ? <ChevronDown {...iconProps(14)} /> : null}
    </button>
  );
}
