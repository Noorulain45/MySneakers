import { Cart } from './cart.interface';
export declare class CartService {
    private cart;
    getCart(): Cart;
    addItem(productId: string, quantity: number, name: string, price: number, image: string): Cart;
    updateItem(itemId: string, quantity: number): Cart;
    removeItem(itemId: string): Cart;
    clearCart(): void;
    private recalculate;
}
