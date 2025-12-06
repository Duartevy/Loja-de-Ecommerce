import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { EnviromentsService } from '../enviroments.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient, private env: EnviromentsService) { }

  // Produtos
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.env.getApiUrl()}/products`);
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.env.getApiUrl()}/products/${id}`);
  }

  createProduct(product: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<Product>(`${this.env.getApiUrl()}/products`, product);
  }

  updateProduct(id: number, product: Partial<Product>): Observable<Product> {
    return this.http.put<Product>(`${this.env.getApiUrl()}/products/${id}`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.env.getApiUrl()}/products/${id}`);
  }
}