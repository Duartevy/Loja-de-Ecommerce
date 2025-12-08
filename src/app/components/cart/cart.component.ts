import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CartItem } from '../../models/cart-item.model';
import { DialogService } from '../../services/dialog.service';
import { NotificationService } from '../../services/notification.service';
import { CartService } from '../../services/cart-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit, OnDestroy {
  cartItems: CartItem[] = [];
  subtotal: number = 0;
  private cartSubscription!: Subscription;

  constructor(
    private router: Router, 
    private dialogService: DialogService, 
    private notificationService: NotificationService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.cartSubscription = this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
      this.subtotal = this.cartService.getTotalPrice();
    });
  }

  ngOnDestroy(): void {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
  }

  updateQuantity(productId: number, newQuantity: number): void {
    this.cartService.updateQuantity(productId, newQuantity);
  }

  async removeItem(productId: number): Promise<void> {
    const item = this.cartItems.find(item => item.product.id === productId);
    if (!item) return;
    
    try {
      const result = await this.dialogService.confirmDelete(item.product.name);
      
      if (result.confirmed) {
        this.cartService.removeFromCart(productId);
        this.notificationService.success(`${item.product.name} removido do carrinho!`);
      }
    } catch (error) {
      console.error('Erro ao remover item:', error);
      this.notificationService.error('Erro ao remover item do carrinho');
    }
  }

  clearCart(): void {
    this.cartService.clearCart();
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
