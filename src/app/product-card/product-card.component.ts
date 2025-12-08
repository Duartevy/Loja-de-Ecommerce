import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NotificationService } from '../services/notification.service';
import { CartService } from '../services/cart-service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    barcode: ''
  };

  constructor(
    private router: Router, 
    private notificationService: NotificationService,
    private cartService: CartService
  ) {}

  getRatingStars(rating: number = 0): number[] {
    return Array(5).fill(0).map((_, i) => i < rating ? 1 : 0);
  }

  formatPrice(price: number): string {
    return price.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    target.src = 'https://via.placeholder.com/300x200?text=Produto';
  }

  editProduct(): void {
    if (this.product.id) {
      this.router.navigate(['/edit', this.product.id]);
    }
  }

  addToCart(): void {
    this.cartService.addToCart(this.product, 1);
    this.notificationService.success('Produto adicionado ao carrinho!');
  }
}
