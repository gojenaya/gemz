import { Lock } from 'lucide-react';
import { Avatar } from './Avatar';
import { Switch } from './Switch';
import { iconProps } from './icon';
import './NoteCard.css';

type NoteCardProps = {
  avatar: string;
  placeholder?: string;
  hint?: string;
  onlyMe: boolean;
  onOnlyMeChange?: (on: boolean) => void;
  note?: string;
  onNoteChange?: (note: string) => void;
};

export function NoteCard({
  avatar,
  placeholder = 'add a note for future you',
  hint = 'e.g. order the smoked lamb, go at sunset',
  onlyMe,
  onOnlyMeChange,
  note,
  onNoteChange,
}: NoteCardProps) {
  return (
    <div className="note-card">
      <Avatar src={avatar} size={40} />
      <div className="note-card__card">
        <textarea
          className="note-card__input text-body"
          placeholder={placeholder}
          rows={1}
          aria-label={placeholder}
          value={note}
          onChange={onNoteChange ? (e) => onNoteChange(e.target.value) : undefined}
        />
        <p className="note-card__hint text-aside">{hint}</p>
        <div className="note-card__divider" />
        <div className="note-card__privacy">
          <Lock {...iconProps(16)} />
          <div className="note-card__privacy-text">
            <span className="note-card__privacy-label">only me</span>
            <span className="note-card__privacy-helper text-caption">friends won't see this gem</span>
          </div>
          <Switch on={onlyMe} label="only me" onChange={onOnlyMeChange} />
        </div>
      </div>
    </div>
  );
}
