import './Switch.css';

type SwitchProps = {
  on: boolean;
  label: string;
  onChange?: (on: boolean) => void;
};

export function Switch({ on, label, onChange }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      className={['switch', on ? 'switch--on' : 'switch--off'].join(' ')}
      onClick={() => onChange?.(!on)}
    >
      <span className="switch__knob" />
    </button>
  );
}
