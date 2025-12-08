import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HeaderComponentComponent } from './header-component/header-component.component';
import { ProductCardComponent } from './product-card/product-card.component';
import { FooterComponent } from './components/footer/footer.component';
import { NotificationComponent } from './components/notification/notification.component';
import { DialogComponent } from './components/dialog/dialog.component';
import { CommonModule } from '@angular/common';
import { ProductService } from './services/product.service';
import { Product } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterModule,
    HeaderComponentComponent,
    ProductCardComponent,
    FooterComponent,
    NotificationComponent,
    DialogComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'projeto-front-produtos';
  products: Product[] = [];
  isLoading = false;
  error: string | null = null;

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    // Verifica a rota atual e ouve mudanças
    this.checkRouteAndLoad();
    
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.checkRouteAndLoad();
    });
  }

  private checkRouteAndLoad(): void {
    if (this.isHomePage()) {
      this.loadProducts();
    } else {
      // Limpa estado se não estiver na home
      this.error = null;
      this.isLoading = false;
      this.products = [];
    }
  }

  private isHomePage(): boolean {
    const url = this.router.url;
    return url === '/' || url === '' || url.startsWith('/?');
  }

  private isFormPage(): boolean {
    const url = this.router.url;
    return url.includes('/cadastrar-produto') || url.includes('/edit') || url.includes('/carrinho');
  }

  navigateToProducts(): void {
    this.router.navigate(['/produtos']);
  }

  public isCartPage(): boolean {
    const url = this.router.url;
    return url.includes('/carrinho');
  }

  public isForm(): boolean {
    return this.isFormPage();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.error = null;
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: () => {
        this.error = 'Não foi possível carregar os produtos.';
        this.isLoading = false;
      }
    });
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  }
}
