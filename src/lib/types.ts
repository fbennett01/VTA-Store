export type Colorway = {
  name: string;
  garment: string;
  ink: string;
  image?: string;
};

export type ArtKey =
  | "wordmark"
  | "pier"
  | "point"
  | "monogram"
  | "o805"
  | "stoke"
  | "coords"
  | "sun";

export type GarmentType = "tee" | "hoodie" | "cap" | "tote" | "beanie" | "sticker";

export type Product = {
  id: string;
  name: string;
  type: GarmentType;
  price: number;
  tag: string;
  art: ArtKey;
  blurb: string;
  long: string;
  sizes: string[];
  unavailable: string[];
  care: string;
  colorways: Colorway[];
};

export type CartItem = {
  product: Product;
  colorway: Colorway;
  size: string;
  quantity: number;
};

export type CartContextType = {
  items: CartItem[];
  addItem: (product: Product, colorway: Colorway, size: string) => void;
  removeItem: (productId: string, colorwayName: string, size: string) => void;
  updateQty: (productId: string, colorwayName: string, size: string, qty: number) => void;
  subtotal: number;
  count: number;
  clearCart: () => void;
};
