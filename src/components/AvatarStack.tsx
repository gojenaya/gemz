import { Avatar } from './Avatar';
import './AvatarStack.css';

type AvatarStackProps = {
  people: { name: string; avatar: string }[];
};

export function AvatarStack({ people }: AvatarStackProps) {
  return (
    <div className="avatar-stack">
      {people.map((p) => (
        <Avatar key={p.name} src={p.avatar} alt={p.name} size={28} className="avatar-stack__item" />
      ))}
    </div>
  );
}
