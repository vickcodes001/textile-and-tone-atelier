export type ProductStatus = "available" | "out_of_stock" | "made_on_order";

export type ProductCategory = "crochet" | "tie-dye" | "artwork";

export interface Product {
  id?: string;
  title: string;
  description: string;
  price: string;
  phone: string;
  category: ProductCategory;
  status: ProductStatus;
  imageUrl: string;
  createdAt: number;
}
