import { CartService } from './cart.service';
import { AddToCartDto, UpdateCartItemDto } from './cart.dto';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    getCart(): import("./cart.interface").Cart;
    addToCart(dto: AddToCartDto): import("./cart.interface").Cart;
    updateItem(itemId: string, dto: UpdateCartItemDto): import("./cart.interface").Cart;
    removeItem(itemId: string): import("./cart.interface").Cart;
    clearCart(): {
        message: string;
    };
}
