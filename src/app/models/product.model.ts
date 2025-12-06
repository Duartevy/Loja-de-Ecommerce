export interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  barcode: string;
  imageUrl?: string;
  category?: string;
  rating?: number;
}