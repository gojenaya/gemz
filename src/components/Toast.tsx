import { Check } from 'lucide-react';
import { iconProps } from './icon';
import './Toast.css';

type ToastProps = {
  message: string;
  className?: string;
  leaving?: boolean;
};

export function Toast({ message, className, leaving = false }: ToastProps) {
  return (
    <div
      className={['toast', 'glass', leaving ? 'toast--leaving' : 'toast--entering', className].filter(Boolean).join(' ')}
      role="status"
    >
      <span className="toast__check">
        <Check {...iconProps(15)} />
      </span>
      <span className="toast__message">{message}</span>
    </div>
  );
}
