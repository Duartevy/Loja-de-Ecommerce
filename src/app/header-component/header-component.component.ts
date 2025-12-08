import { Component } from '@angular/core';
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
export class HeaderComponentComponent {
  // Contador de itens no carrinho
  cartItemCount: number = 0;
  searchQuery: string = '';
  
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
