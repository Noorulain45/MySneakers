"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let CartService = class CartService {
    cart = { items: [], total: 0 };
    getCart() {
        return this.recalculate();
    }
    addItem(productId, quantity, name, price, image) {
        const existing = this.cart.items.find((i) => i.productId === productId);
        if (existing) {
            existing.quantity += quantity;
        }
        else {
            this.cart.items.push({ id: (0, crypto_1.randomUUID)(), productId, quantity, name, price, image });
        }
        return this.recalculate();
    }
    updateItem(itemId, quantity) {
        const item = this.cart.items.find((i) => i.id === itemId);
        if (!item)
            throw new common_1.NotFoundException(`Cart item ${itemId} not found`);
        if (quantity <= 0) {
            this.cart.items = this.cart.items.filter((i) => i.id !== itemId);
        }
        else {
            item.quantity = quantity;
        }
        return this.recalculate();
    }
    removeItem(itemId) {
        const exists = this.cart.items.some((i) => i.id === itemId);
        if (!exists)
            throw new common_1.NotFoundException(`Cart item ${itemId} not found`);
        this.cart.items = this.cart.items.filter((i) => i.id !== itemId);
        return this.recalculate();
    }
    clearCart() {
        this.cart = { items: [], total: 0 };
    }
    recalculate() {
        this.cart.total = this.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
        return this.cart;
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)()
], CartService);
//# sourceMappingURL=cart.service.js.map