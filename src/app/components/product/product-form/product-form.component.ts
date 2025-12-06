import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../models/product.model';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
  productForm!: FormGroup;
  isEdit = false;
  productId?: number;
  loading = false;
  error: string | null = null;
  router: Router;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    router: Router,
    private route: ActivatedRoute
  ) {
    this.router = router;
  }

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      barcode: ['', Validators.required],
      imageUrl: [''],
      category: [''],
      rating: [null]
    });

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEdit = true;
        this.productId = +id;
        this.loading = true;
        this.productService.getProduct(this.productId).subscribe({
          next: (product) => {
            this.productForm.patchValue(product);
            this.loading = false;
          },
          error: () => {
            this.error = 'Produto não encontrado.';
            this.loading = false;
          }
        });
      }
    });
  }

  onSubmit(): void {
    if (this.productForm.invalid) return;
    this.loading = true;
    const product: Product = this.productForm.value;
    if (this.isEdit && this.productId) {
      this.productService.updateProduct(this.productId, product).subscribe({
        next: () => this.router.navigate(['/products']),
        error: (error) => {
          console.error('Erro ao atualizar produto:', error);
          this.error = 'Erro ao atualizar produto: ' + (error?.error?.message || error?.message || 'Erro desconhecido');
          this.loading = false;
        }
      });
    } else {
      this.productService.createProduct(product).subscribe({
        next: () => this.router.navigate(['/products']),
        error: (error) => {
          console.error('Erro ao criar produto:', error);
          this.error = 'Erro ao criar produto: ' + (error?.error?.message || error?.message || 'Erro desconhecido');
          this.loading = false;
        }
      });
    }
  }
}
