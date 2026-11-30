import type { LucideIcon } from 'lucide-react';
import { iconProps } from './icon';
import './IconButton.css';

export type IconButtonSize = 44 | 32;
export type IconButtonStyle = 'surface' | 'glass' | 'ink';

type IconButtonProps = {
  icon: LucideIcon;
  label: string;
  size?: IconButtonSize;
  variant?: IconButtonStyle;
  onClick?: () => void;
};

export function IconButton({ icon: Icon, label, size = 44, variant = 'glass', onClick }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={['icon-button', `icon-button--${size}`, `icon-button--${variant}`, variant === 'glass' ? 'glass' : '']
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
    >
      <Icon {...iconProps(size === 44 ? 20 : 16)} />
    </button>
  );
}
