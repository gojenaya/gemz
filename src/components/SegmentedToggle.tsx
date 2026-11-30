import { Bookmark, Check, type LucideIcon } from 'lucide-react';
import { iconProps } from './icon';
import './SegmentedToggle.css';

export type SegmentedToggleSelected = 'first' | 'second';

type SegmentedToggleProps = {
  firstLabel?: string;
  secondLabel?: string;
  firstCount?: number;
  secondCount?: number;
  counts?: boolean;
  firstIcon?: LucideIcon;
  secondIcon?: LucideIcon;
  selected: SegmentedToggleSelected;
  onChange?: (selected: SegmentedToggleSelected) => void;
};

export function SegmentedToggle({
  firstLabel = 'want to go',
  secondLabel = 'been',
  firstCount,
  secondCount,
  counts = true,
  firstIcon = Bookmark,
  secondIcon = Check,
  selected,
  onChange,
}: SegmentedToggleProps) {
  const options = [
    { key: 'first' as const, label: firstLabel, count: firstCount, Icon: firstIcon },
    { key: 'second' as const, label: secondLabel, count: secondCount, Icon: secondIcon },
  ];
  return (
    <div className={['segmented-toggle', `segmented-toggle--${selected}`].join(' ')} role="radiogroup">
      <span className="segmented-toggle__thumb" aria-hidden="true" />
      {options.map(({ key, label, count, Icon }) => {
        const active = selected === key;
        return (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={active}
            className={['segmented-toggle__option', active ? 'is-selected' : ''].filter(Boolean).join(' ')}
            onClick={() => onChange?.(key)}
          >
            <Icon {...iconProps(16)} />
            <span className="segmented-toggle__label">{label}</span>
            {counts && count !== undefined ? <span className="segmented-toggle__count">{count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
