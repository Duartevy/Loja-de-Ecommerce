import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NotificationService } from '../services/notification.service';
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

  constructor(private router: Router, private notificationService: NotificationService) {}

  getRatingStars(rating: number = 0): number[] {
    return Array(5).fill(0).map((_, i) => i < rating ? 1 : 0);
  }

  formatPrice(price: number): string {
    return price.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  onImageError(event: any): void {
    // Se a imagem falhar, usa uma imagem placeholder
    event.target.src = 'https://via.placeholder.com/300x200?text=Produto';
  }

  editProduct(): void {
    if (this.product.id) {
      this.router.navigate(['/edit', this.product.id]);
    }
  }

  addToCart(): void {
    // Implementação simples usando localStorage enquanto o CartService não está disponível
    const cartItem = {
      product: this.product,
      quantity: 1
    };

    const existingCart = localStorage.getItem('shopping_cart');
    let cart = existingCart ? JSON.parse(existingCart) : [];
    
    const existingItem = cart.find((item: any) => item.product.id === cartItem.product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem('shopping_cart', JSON.stringify(cart));
    
    // Disparar evento para notificar outras abas/componentes
    window.dispatchEvent(new Event('cart-updated'));
    
    // Mostrar notificação moderna
    this.notificationService.success('Produto adicionado ao carrinho!');
  }
}
