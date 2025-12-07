import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../../models/product.model';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.error = null;
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = 'Não foi possível carregar os produtos. Tente novamente mais tarde.';
        this.isLoading = false;
      }
    });
  }

  onEdit(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/products', id, 'edit']);
    }
  }

  onDelete(id: number | undefined): void {
    if (id && confirm('Tem certeza que deseja excluir este produto?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.products = this.products.filter(p => p.id !== id);
        },
        error: () => {
          alert('Não foi possível excluir o produto.');
        }
      });
    }
  }

  onAddToCart(product: Product): void {
    // Lógica para adicionar ao carrinho
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  }

  onImageError(event: any): void {
    // Se a imagem falhar, usa uma imagem placeholder
    event.target.src = 'https://via.placeholder.com/300x200?text=Produto';
  }
}
