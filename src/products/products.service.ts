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

  getProduct(id: string): Product | undefined {
    const [product] = this.findProduct(id);
    if (!product) {
      throw new NotFoundException('Could not find product.');
    }
    return product;
  }

  insertProduct(title: string, description: string, price: string): string {
    const prodId = Math.floor(Math.random() * Date.now()).toString(16);
    const newProduct = new Product(prodId, title, description, Number(price));
    this.product.push(newProduct);
    return prodId;
  }

  private findProduct(id: string): [Product, number] {
    const productIndex = this.product.findIndex((p) => p.id === id);
    if (productIndex === -1) {
      throw new NotFoundException('Could not find product.');
    }
    return [this.product[productIndex], productIndex];
  }

  updateProduct(
    id: string,
    productData: Product) {
    const [product, index] = this.findProduct(id);
    const updatedProduct = {
      title: productData.title ?? null,
      description: productData.description ?? null,
      price: productData.price ?? null,
    };
    this.product[index] = { ...product, ...updatedProduct };
    return updatedProduct;
  }

  partialUpdateProduct(
    id: string,
    productData: Partial<Product>) {
    const [product, index] = this.findProduct(id);
    const updatedProduct = { ...product, ...productData };
    this.product[index] = updatedProduct;
    return updatedProduct;
  }

  deleteProduct(id: string) {
    const [product, index] = this.findProduct(id);
    if (!product) {
      throw new NotFoundException('Could not find product.');
    }
    this.product.splice(index, 1);
  }
}
