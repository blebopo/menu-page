import type { MenuItem } from "../types/menu";

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Margherita Pizza",
    price: 9.99,
    category: "Pizza",
    imageUrl: "/images/margherita.jpg",
    available: true,
    ingredients: ["red tomatoes", "white fresh mozzarella", "green basil"],
  },
  {
    id: "2",
    name: "Pepperoni Pizza",
    price: 11.99,
    category: "Pizza",
    imageUrl: "/images/pepperoni.jpg",
    available: false,
    ingredients: ["pizza sauce", "shredded mozarella", "sliced pepporoni"],
  },
  {
    id: "3",
    name: "Caesar Salad",
    price: 7.5,
    category: "Salads",
    imageUrl: "/images/caeser-salad.webp",
    available: true,
    ingredients: ["romaine lettuce", "crunchy croutons", "parmesan cheese"],
  },
];
