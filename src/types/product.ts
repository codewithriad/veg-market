export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  categoryId?: string | number;
  price: number;
  thumbnail: string;
  images?: string[];
  rating: number;
  stock: number;
  discountPercentage: number;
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
