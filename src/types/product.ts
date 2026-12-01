export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryId?: string | number;
  categorySlug?: string;
  price: number;
  thumbnail: string;
  images?: string[];
  rating?: number;
  stock: number;
  discountPercentage?: number;
  isAvailable?: boolean;
}

export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface CartProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}
