import { Routes } from '@angular/router';
import { SearchComponent } from './search/search.component';

export const routes: Routes = [
    { path: 'products', loadChildren: () => import('./components/product/product.module').then(m => m.ProductModule) },
    { path: 'search', component: SearchComponent },
    { path: '', redirectTo: '/products', pathMatch: 'full' }
];
