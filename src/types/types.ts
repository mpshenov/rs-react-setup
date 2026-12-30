export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
};

export type Theme = 'light' | 'dark';

export type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

export type CartItem = Product & { quantity: number };

export type CartState = {
  items: CartItem[];
  add: (product: Product) => void;
  remove: (id: number) => void;
  changeQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
};

export type ProductsState = {
  products: Product[];
  status: 'idle' | 'loading' | 'success' | 'error';
  error: string | null;
  fetchProducts: () => Promise<void>;
};
