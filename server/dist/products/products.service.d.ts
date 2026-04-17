import { ConfigService } from '@nestjs/config';
import { Product } from './product.interface';
export declare class ProductsService {
    private config;
    private readonly hygraphUrl;
    private readonly hygraphToken;
    constructor(config: ConfigService);
    findAll(category?: string): Promise<Product[]>;
    findOne(id: string): Promise<Product>;
}
