export interface CartItem {
    id: string;
    productId: string;
    quantity: number;
    name: string;
    price: number;
    image: string;
}
export interface Cart {
    items: CartItem[];
    total: number;
}
