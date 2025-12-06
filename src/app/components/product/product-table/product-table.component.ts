import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-table',
  templateUrl: './product-table.component.html',
  styleUrls: ['./product-table.component.css']
})
export class ProductTableComponent {
  @Input() products: Product[] = [];
  @Output() edit = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();
  @Output() addToCart = new EventEmitter<Product>();

  displayedColumns: string[] = ['name', 'price', 'barcode', 'actions'];

  onEdit(productId: number): void {
    this.edit.emit(productId);
  }

  onDelete(productId: number): void {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      this.delete.emit(productId);
    }
  }

  onAddToCart(product: Product): void {
    this.addToCart.emit(product);
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  }
}
