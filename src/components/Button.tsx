import type { LucideIcon } from 'lucide-react';
import { iconProps } from './icon';
import './Button.css';

export type ButtonType = 'primary' | 'outline' | 'text';
export type ButtonSize = 'large' | 'small';

type ButtonProps = {
  label: string;
  type?: ButtonType;
  size?: ButtonSize;
  icon?: LucideIcon;
  leadingIcon?: boolean;
  onClick?: () => void;
  className?: string;
};

export function Button({
  label,
  type = 'primary',
  size = 'large',
  icon: Icon,
  leadingIcon = true,
  onClick,
  className,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={['button', `button--${type}`, `button--${size}`, className].filter(Boolean).join(' ')}
      onClick={onClick}
    >
      {leadingIcon && Icon ? <Icon {...iconProps(size === 'large' ? 20 : 16)} /> : null}
      <span className="button__label">{label}</span>
    </button>
  );
}
