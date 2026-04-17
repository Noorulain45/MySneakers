import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { Product } from './product.interface';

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

@Injectable()
export class ProductsService {
  private readonly hygraphUrl: string;
  private readonly hygraphToken: string;

  constructor(private config: ConfigService) {
    this.hygraphUrl = this.config.getOrThrow<string>('HYGRAPH_API_URL');
    this.hygraphToken = this.config.getOrThrow<string>('HYGRAPH_API_TOKEN');
  }

  async findAll(category?: string): Promise<Product[]> {
    try {
      const variables = category ? { category } : {};
      const query = category
        ? `query GetProducts($category: String) {
            products(stage: PUBLISHED, where: { category: $category }) {
              id name price category badge image { url }
            }
          }`
        : `{ products(stage: PUBLISHED) { id name price category badge image { url } } }`;

      const { data } = await axios.post(
        this.hygraphUrl,
        { query, variables },
        {
          headers: {
            Authorization: `Bearer ${this.hygraphToken}`,
            'Content-Type': 'application/json',
          },
        },
      );

      if (data.errors) {
        throw new InternalServerErrorException(data.errors[0].message);
      }

      return data.data.products.map((p: any) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.image?.url ?? '',
        category: p.category,
        badge: p.badge ?? undefined,
      }));
    } catch (err) {
      if (err instanceof InternalServerErrorException) throw err;
      throw new InternalServerErrorException('Failed to fetch products from Hygraph');
    }
  }

  async findOne(id: string): Promise<Product> {
    try {
      const { data } = await axios.post(
        this.hygraphUrl,
        {
          query: `query GetProduct($id: ID!) { product(where: { id: $id }) { id name price category badge image { url } } }`,
          variables: { id },
        },
        {
          headers: {
            Authorization: `Bearer ${this.hygraphToken}`,
            'Content-Type': 'application/json',
          },
        },
      );

      if (data.errors) throw new InternalServerErrorException(data.errors[0].message);

      const p = data.data.product;
      return { id: p.id, name: p.name, price: p.price, image: p.image?.url ?? '', category: p.category, badge: p.badge };
    } catch (err) {
      if (err instanceof InternalServerErrorException) throw err;
      throw new InternalServerErrorException('Failed to fetch product from Hygraph');
    }
  }
}
