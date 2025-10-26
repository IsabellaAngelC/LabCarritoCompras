export interface Product {
  id: string;
  name: string;
  price: number;
  docId?: string;
}

export interface InitialState {
  products: Product[];
  cart: Product[];
}
