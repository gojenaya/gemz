import { Badge } from './Badge';
import './GemRow.css';

type GemRowProps = {
  isNew?: boolean;
  name: string;
  meta: string;
  from: string;
  avatar: string;
  photo: string;
  quote: string;
};

export function GemRow({ isNew = false, name, meta, from, avatar, photo, quote }: GemRowProps) {
  return (
    <article className={['gem-row', isNew ? 'gem-row--new' : ''].filter(Boolean).join(' ')}>
      <div className="gem-row__top">
        <img className="gem-row__photo" src={photo} alt="" width={64} height={64} />
        <div className="gem-row__text">
          <h3 className="gem-row__name text-subhead">{name}</h3>
          <p className="gem-row__meta text-aside">{meta}</p>
          <p className="gem-row__from">
            <img className="gem-row__avatar" src={avatar} alt="" width={16} height={16} />
            <span className="text-caption">{from}</span>
          </p>
        </div>
        {isNew ? <Badge label="new" /> : null}
      </div>
      <p className="gem-row__quote text-aside">{quote}</p>
    </article>
  );
}
