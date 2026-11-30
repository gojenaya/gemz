import './DishChip.css';

type DishChipProps = {
  dish: string;
  photo: string;
};

export function DishChip({ dish, photo }: DishChipProps) {
  return (
    <span className="dish-chip">
      <img className="dish-chip__photo" src={photo} alt="" width={28} height={28} />
      <span className="dish-chip__name">{dish}</span>
    </span>
  );
}
