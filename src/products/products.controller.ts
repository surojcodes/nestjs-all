import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './products.model';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }
  @Get()
  getProducts(
    @Query('sortBy') sortBy: string,
    @Query('sortOrder') sortOrder: string
  ): { products: Product[]; } {
    return { products: this.productsService.getProducts(sortBy, sortOrder) };
  }

  @Get(':id')
  getProduct(@Param('id') productId: string) {
    return this.productsService.getProduct(productId);
  }

  @Post()
  addProduct(
    @Body('title') productTitle: string,
    @Body('description') productDescription: string,
    @Body('price') productPrice: string) {
    const prodId = this.productsService.insertProduct(productTitle, productDescription, productPrice);
    return { id: prodId };
  }

  @Put(':id')
  updateProduct(
    @Param('id') productId: string,
    @Body() productData: Product) {
    return this.productsService.updateProduct(productId, productData);
  }

  @Patch(':id')
  partialUpdateProduct(
    @Param('id') productId: string,
    @Body() productData: Partial<Product>) {
    return this.productsService.partialUpdateProduct(productId, productData);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteProduct(@Param('id') productId: string) {
    return this.productsService.deleteProduct(productId);
  }
}
