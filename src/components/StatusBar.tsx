import './StatusBar.css';

type StatusBarProps = {
  time?: string;
};

export function StatusBar({ time = '9:41' }: StatusBarProps) {
  return (
    <div className="status-bar">
      <span className="status-bar__time text-title">{time}</span>
    </div>
  );
}
