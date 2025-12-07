package com.example.lojabackend.controller;

import com.example.lojabackend.dto.CreateProductDTO;
import com.example.lojabackend.model.Product;
import com.example.lojabackend.repository.ProductRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
@CrossOrigin(origins = "http://localhost:4200")
public class ProductController {

    private final ProductRepository productRepository;

    public ProductController(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @GetMapping
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        return productRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Product> createProduct(@RequestBody CreateProductDTO dto) {
        Product product = new Product();
        product.setName(dto.getName());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setBarcode("PROD-" + System.currentTimeMillis()); // código de barras automático
        product.setImageUrl(dto.getImageUrl());
        product.setCategory(dto.getCategory());
        product.setRating(null); // Rating null por padrão
        
        Product savedProduct = productRepository.save(product);
        return ResponseEntity.ok(savedProduct);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody CreateProductDTO dto) {
        return productRepository.findById(id)
                .map(existingProduct -> {
                    existingProduct.setName(dto.getName());
                    existingProduct.setDescription(dto.getDescription());
                    existingProduct.setPrice(dto.getPrice());
                    // Não atualiza barcode para manter o original
                    existingProduct.setImageUrl(dto.getImageUrl());
                    existingProduct.setCategory(dto.getCategory());
                    // Rating permanece null ou valor anterior
                    return ResponseEntity.ok(productRepository.save(existingProduct));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        return productRepository.findById(id)
                .map(product -> {
                    productRepository.delete(product);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
