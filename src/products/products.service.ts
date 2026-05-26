import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './products.model';

@Injectable()
export class ProductsService {
  private product: Product[] = [];

  getProducts(sortBy: string | number, sortOrder: string): Product[] {
    if (sortBy && sortOrder) {
      const sortedProducts = [...this.product].sort((a, b) => {
        if (sortOrder === 'asc') {
          return a[sortBy] > b[sortBy] ? 1 : -1;
        } else {
          return a[sortBy] < b[sortBy] ? 1 : -1;
        }
      });
      return sortedProducts;
    }
    return this.product;
  }

}
