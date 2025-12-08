import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CartItem } from '../../models/cart-item.model';
import { DialogService } from '../../services/dialog.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  subtotal: number = 0;

  constructor(private router: Router, private dialogService: DialogService, private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.loadCart();
    this.calculateSubtotal();
    
    // Ouvir mudanças no localStorage
    window.addEventListener('storage', () => {
      this.loadCart();
      this.calculateSubtotal();
    });
    
    // Ouvir mudanças na mesma aba
    window.addEventListener('cart-updated', () => {
      this.loadCart();
      this.calculateSubtotal();
    });
  }

  loadCart(): void {
    const savedCart = localStorage.getItem('shopping_cart');
    if (savedCart) {
      this.cartItems = JSON.parse(savedCart);
    }
  }

  saveCart(): void {
    localStorage.setItem('shopping_cart', JSON.stringify(this.cartItems));
    
    // Disparar evento para notificar outras abas/componentes
    window.dispatchEvent(new Event('cart-updated'));
  }

  calculateSubtotal(): void {
    this.subtotal = this.cartItems.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  }

  updateQuantity(productId: number, newQuantity: number): void {
    if (newQuantity <= 0) return;
    
    const item = this.cartItems.find(item => item.product.id === productId);
    if (item) {
      item.quantity = newQuantity;
      this.saveCart();
      this.calculateSubtotal();
    }
  }

  async removeItem(productId: number): Promise<void> {
    const item = this.cartItems.find(item => item.product.id === productId);
    if (!item) return;
    
    try {
      const result = await this.dialogService.confirmDelete(item.product.name);
      
      if (result.confirmed) {
        this.cartItems = this.cartItems.filter(item => item.product.id !== productId);
        this.saveCart();
        this.calculateSubtotal();
        
        this.notificationService.success(`${item.product.name} removido do carrinho!`);
      }
    } catch (error) {
      console.error('Erro ao remover item:', error);
      this.notificationService.error('Erro ao remover item do carrinho');
    }
  }

  clearCart(): void {
    this.cartItems = [];
    this.saveCart();
    this.calculateSubtotal();
  }

  formatPrice(price: number): string {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
  }

  continueShopping(): void {
    this.router.navigate(['/produtos']);
  }

  checkout(): void {
    alert('Redirecionando para a página de pagamento...');
  }
}
