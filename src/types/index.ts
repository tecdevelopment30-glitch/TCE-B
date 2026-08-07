export type CategoryName = 'Clothing' | 'Electronics' | 'Home Products' | 'Beauty & Personal Care';

export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: CategoryName;
  image: string;
  featured?: boolean;
  color?: string;
  stock?: number;
};

export type CartItem = Product & {
  quantity: number;
};

export type OrderInput = {
  fullName: string;
  address: string;
  phoneNumber: string;
  whatsappNumber?: string;
};

export type Order = {
  id: string;
  customer: OrderInput;
  items: CartItem[];
  total: number;
  createdAt: string;
};

export type AdminUser = {
  email: string;
  passwordHash: string;
};
