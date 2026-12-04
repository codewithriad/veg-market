export interface Product {
  _id: string;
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

export interface ProductApiResponse {
  success: boolean;
  total: number;
  data: Product[];
}

export interface ProductResponse {
  success: boolean;
  total: number;
  data: Product[];
}

export interface CategoryProductResponse {
  success: boolean;
  total: number;
  products: Product[];
}

export interface CartProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}
