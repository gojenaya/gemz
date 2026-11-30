import './VibeChip.css';

type VibeChipProps = {
  label: string;
};

export function VibeChip({ label }: VibeChipProps) {
  return <span className="vibe-chip">{label}</span>;
}
