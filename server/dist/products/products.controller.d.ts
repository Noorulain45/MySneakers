import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(category?: string): Promise<import("./product.interface").Product[]>;
    findOne(id: string): Promise<import("./product.interface").Product>;
}
