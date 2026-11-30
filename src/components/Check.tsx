import { Check as CheckIcon } from 'lucide-react';
import { iconProps } from './icon';
import './Check.css';

type CheckProps = {
  on: boolean;
};

export function Check({ on }: CheckProps) {
  return (
    <span className={['check', on ? 'check--on' : 'check--off'].join(' ')} aria-hidden="true">
      {on ? <CheckIcon {...iconProps(13)} /> : null}
    </span>
  );
}
