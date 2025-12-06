import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private apiService: ApiService) {}

  getProducts(): Observable<Product[]> {
    return this.apiService.getProducts();
  }

  getProduct(id: number): Observable<Product> {
    return this.apiService.getProduct(id);
  }

  createProduct(product: Omit<Product, 'id'>): Observable<Product> {
    return this.apiService.createProduct(product);
  }

  updateProduct(id: number, product: Partial<Product>): Observable<Product> {
    return this.apiService.updateProduct(id, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.apiService.deleteProduct(id);
  }
}