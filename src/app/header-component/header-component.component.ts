import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header-component',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './header-component.component.html',
  styleUrls: ['./header-component.component.css']
})
export class HeaderComponentComponent implements OnInit {
  // Contador de itens no carrinho
  cartItemCount: number = 0;
  searchQuery: string = '';
  
  ngOnInit() {
    this.updateCartCount();
    
    // Ouvir mudanças no carrinho
    window.addEventListener('storage', () => {
      this.updateCartCount();
    });
    
    // Ouvir mudanças na mesma aba
    window.addEventListener('cart-updated', () => {
      this.updateCartCount();
    });
  }
  
  private updateCartCount(): void {
    const savedCart = localStorage.getItem('shopping_cart');
    if (savedCart) {
      const cart = JSON.parse(savedCart);
      this.cartItemCount = cart.reduce((total: number, item: any) => total + item.quantity, 0);
    } else {
      this.cartItemCount = 0;
    }
  }
  
  // Simulando adição de itens ao carrinho
  addToCart() {
    this.cartItemCount++;
  }
  
  // Método para limpar o carrinho
  clearCart() {
    this.cartItemCount = 0;
  }

  constructor(private router: Router) {}

  goToCart(): void {
    this.router.navigate(['/carrinho']);
  }

  onSearch(event: Event) {
    event.preventDefault();
    if (this.searchQuery.trim()) {
      this.router.navigate(['/search'], { 
        queryParams: { q: this.searchQuery.trim() } 
      });
      this.searchQuery = '';
    }
  }
}
