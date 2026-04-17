"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
const GET_PRODUCTS_QUERY = `
  query GetProducts($category: String) {
    products(stage: PUBLISHED, where: { category: $category }) {
      id
      name
      price
      category
      badge
      image {
        url
      }
    }
  }
`;
let ProductsService = class ProductsService {
    config;
    hygraphUrl;
    hygraphToken;
    constructor(config) {
        this.config = config;
        this.hygraphUrl = this.config.getOrThrow('HYGRAPH_API_URL');
        this.hygraphToken = this.config.getOrThrow('HYGRAPH_API_TOKEN');
    }
    async findAll(category) {
        try {
            const variables = category ? { category } : {};
            const query = category
                ? `query GetProducts($category: String) {
            products(stage: PUBLISHED, where: { category: $category }) {
              id name price category badge image { url }
            }
          }`
                : `{ products(stage: PUBLISHED) { id name price category badge image { url } } }`;
            const { data } = await axios_1.default.post(this.hygraphUrl, { query, variables }, {
                headers: {
                    Authorization: `Bearer ${this.hygraphToken}`,
                    'Content-Type': 'application/json',
                },
            });
            if (data.errors) {
                throw new common_1.InternalServerErrorException(data.errors[0].message);
            }
            return data.data.products.map((p) => ({
                id: p.id,
                name: p.name,
                price: p.price,
                image: p.image?.url ?? '',
                category: p.category,
                badge: p.badge ?? undefined,
            }));
        }
        catch (err) {
            if (err instanceof common_1.InternalServerErrorException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch products from Hygraph');
        }
    }
    async findOne(id) {
        try {
            const { data } = await axios_1.default.post(this.hygraphUrl, {
                query: `query GetProduct($id: ID!) { product(where: { id: $id }) { id name price category badge image { url } } }`,
                variables: { id },
            }, {
                headers: {
                    Authorization: `Bearer ${this.hygraphToken}`,
                    'Content-Type': 'application/json',
                },
            });
            if (data.errors)
                throw new common_1.InternalServerErrorException(data.errors[0].message);
            const p = data.data.product;
            return { id: p.id, name: p.name, price: p.price, image: p.image?.url ?? '', category: p.category, badge: p.badge };
        }
        catch (err) {
            if (err instanceof common_1.InternalServerErrorException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch product from Hygraph');
        }
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], ProductsService);
//# sourceMappingURL=products.service.js.map