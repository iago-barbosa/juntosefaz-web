export type Material = "PLA" | "PETG" | "Resina";

export type CatalogProduct = {
  id: number;
  name: string;
  description: string | null;
  price_cents: number;
  image_url: string | null;
  material: Material;
  color: string | null;
};

export type CartItem = {
  productId: number;
  quantity: number;
  name: string;
  price_cents: number;
  image_url: string | null;
};
