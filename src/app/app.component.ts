import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponentComponent } from './header-component/header-component.component';
import { ProductCardComponent } from './product-card/product-card.component';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category?: string;
  rating?: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet, 
    HeaderComponentComponent,
    ProductCardComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'projeto-front-produtos';
  
    products: Product[] = [
    {
      id: 1,
      name: 'Smartphone XYZ',
      description: 'Smartphone de última geração com câmera de 48MP e tela AMOLED de 6.5"',
      price: 2499.99,
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      category: 'Celulares',
      rating: 4
    },
    {
      id: 2,
      name: 'Notebook Pro',
      description: 'Notebook potente com processador i7 e 16GB de RAM',
      price: 4599.90,
      imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      category: 'Notebooks',
      rating: 5
    },
    {
      id: 3,
      name: 'Fone Bluetooth',
      description: 'Fone de ouvido sem fio com cancelamento de ruído',
      price: 599.90,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      category: 'Acessórios',
      rating: 4
    },
    {
      id: 4,
      name: 'Smart TV 55"',
      description: 'TV inteligente 4K com HDR e Android TV',
      price: 3299.00,
      imageUrl: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      category: 'TVs',
      rating: 5
    }
  ];
}
