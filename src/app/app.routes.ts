import { Routes } from '@angular/router';
import { SearchComponent } from './search/search.component';
import { ProductPageComponent } from './components/product-page/product-page.component';
import { CartComponent } from './components/cart/cart.component';

export const routes: Routes = [
    { path: 'home', loadChildren: () => import('./components/product/product.module').then(m => m.ProductModule) },
    { path: 'produtos', component: ProductPageComponent },
    { path: 'carrinho', component: CartComponent },
    { path: 'search', component: SearchComponent },
    { path: '', redirectTo: '/home', pathMatch: 'full' }
];
