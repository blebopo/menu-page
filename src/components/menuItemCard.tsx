import type { MenuItem } from "../types/menu";
import "../styles/menu.css";

interface Props {
  item: MenuItem;
}

export default function MenuItemCard({ item }: Props) {
  return (
    <>
      <div className="menu-card">
        {item.imageUrl && <img src={item.imageUrl} alt={item.name} />}

        <div className="menu-card__content">
          <h2>{item.name}</h2>
          <h3>Ingredients</h3>
          <ul>
            {item.ingredients.map((ingredient) => {
              return <li>{ingredient}</li>;
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
