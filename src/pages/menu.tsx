import { useState } from "react";
import { menuItems } from "../data/menuData";
import MenuItemCard from "../components/menuItemCard";
import type { MenuItem } from "../types/menu";

export default function MenuPage() {
  const [items, setItems] = useState(menuItems);
  const [availability, setAvailability] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setAvailability(e.target.value);
  }

  function handleRestock(id: string) {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, available: true } : item,
      ),
    );
  }

  function RenderMenuItems(items: (MenuItem) []) {
    const filteredItems = items.filter((item) => {
      if (availability === "available") return item.available === true;
      if (availability === "unavailable") return item.available === false;
      return true; // show all
    });

    
      return filteredItems.map((menuItem) => {
        return(
        <div key={menuItem.id}>
          <MenuItemCard item={menuItem} />

          {!menuItem.available && availability !== "" && (
            <button onClick={() => handleRestock(menuItem.id)}>Restock</button>
          )}
        </div>)
    });
    
  }

  return (
    <div className="menu-cards">
      <label htmlFor="menu-items">Choose items to restock:</label>
      <select
        id="menu-items"
        name="menu-items"
        value={availability}
        onChange={handleChange}
      >
        <option value="">-- All --</option>
        <option value="available">Available</option>
        <option value="unavailable">Unavailable</option>
      </select>

      <h1>Menu Items</h1>
      {RenderMenuItems(items)}
    
    </div>
  );
}
