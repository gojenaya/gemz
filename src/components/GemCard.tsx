import './GemCard.css';

type GemCardProps = {
  gemId?: string;
  name: string;
  meta: string;
  lovedBy: string;
  photo: string;
  avatar: string;
  onClick?: () => void;
};

export function GemCard({ gemId, name, meta, lovedBy, photo, avatar, onClick }: GemCardProps) {
  return (
    <button type="button" className="gem-card" data-gem-id={gemId} onClick={onClick}>
      <img className="gem-card__photo" src={photo} alt="" width={76} height={76} />
      <span className="gem-card__text">
        <span className="gem-card__name text-subhead">{name}</span>
        <span className="gem-card__meta text-aside">{meta}</span>
        <span className="gem-card__loved-by">
          <img className="gem-card__avatar" src={avatar} alt="" width={18} height={18} />
          <span className="text-caption">{lovedBy}</span>
        </span>
      </span>
    </button>
  );
}
