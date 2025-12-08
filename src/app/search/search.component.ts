import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './search.component.html'
})
export class SearchComponent implements OnInit {
  searchQuery: string = '';
  searchResults: Product[] = [];
  isLoading: boolean = false;
  error: string | null = null;
  
  constructor(private route: ActivatedRoute, private productService: ProductService) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.searchQuery = params['q'] || '';
      if (this.searchQuery.trim()) {
        this.performSearch();
      }
    });
  }
  
  performSearch(): void {
    if (!this.searchQuery.trim()) return;
    
    this.isLoading = true;
    this.error = null;
    
    this.productService.getProducts().subscribe({
      next: (products) => {
        // Filtrar produtos pelo termo de busca
        this.searchResults = products.filter(product => 
          product.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          product.description?.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          product.barcode?.includes(this.searchQuery)
        );
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Erro ao buscar produtos. Tente novamente.';
        this.isLoading = false;
        console.error('Erro na busca:', err);
      }
    });
  }
}
