import { Injectable, NotFoundException } from '@nestjs/common';
import { Cart, CartItem } from './cart.interface';
import { randomUUID } from 'crypto';

@Injectable()
export class CartService {
  // In-memory cart store (single cart for now; extend with sessions/DB as needed)
  private cart: Cart = { items: [], total: 0 };

  getCart(): Cart {
    return this.recalculate();
  }

  addItem(productId: string, quantity: number, name: string, price: number, image: string): Cart {
    const existing = this.cart.items.find((i) => i.productId === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.cart.items.push({ id: randomUUID(), productId, quantity, name, price, image });
    }
    return this.recalculate();
  }

  updateItem(itemId: string, quantity: number): Cart {
    const item = this.cart.items.find((i) => i.id === itemId);
    if (!item) throw new NotFoundException(`Cart item ${itemId} not found`);
    if (quantity <= 0) {
      this.cart.items = this.cart.items.filter((i) => i.id !== itemId);
    } else {
      item.quantity = quantity;
    }
    return this.recalculate();
  }

  removeItem(itemId: string): Cart {
    const exists = this.cart.items.some((i) => i.id === itemId);
    if (!exists) throw new NotFoundException(`Cart item ${itemId} not found`);
    this.cart.items = this.cart.items.filter((i) => i.id !== itemId);
    return this.recalculate();
  }

  clearCart(): void {
    this.cart = { items: [], total: 0 };
  }

  private recalculate(): Cart {
    this.cart.total = this.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    return this.cart;
  }
}
