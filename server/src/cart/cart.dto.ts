export class AddToCartDto {
  productId: string;
  quantity: number;
  name: string;
  price: number;
  image: string;
}

export class UpdateCartItemDto {
  quantity: number;
}
