import './CategoryTile.css';

type CategoryTileProps = {
  label: string;
  image: string;
  onClick?: () => void;
};

export function CategoryTile({ label, image, onClick }: CategoryTileProps) {
  return (
    <button type="button" className="category-tile" onClick={onClick}>
      <span className="category-tile__image">
        <img src={image} alt="" width={44} height={44} />
      </span>
      <span className="category-tile__label">{label}</span>
    </button>
  );
}
