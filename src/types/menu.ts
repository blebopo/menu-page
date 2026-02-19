export interface MenuItem {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
  category: string;
  available: boolean;
  ingredients: (string | null)[];
}
