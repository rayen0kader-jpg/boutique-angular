import { Component, OnInit, inject } from '@angular/core';
import { NgClass, DecimalPipe } from '@angular/common';
import { ProductService } from '../../shared/services/product-service';
import { Produit } from '../../shared/models/produit';
import { ProductDetail } from '../product-detail/product-detail';

@Component({
  selector: 'app-products',
  imports: [NgClass, DecimalPipe, ProductDetail],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  title = 'Liste des produits';
  produits: Produit[] = [];
  selectedProduct: Produit | null = null;
  private productService = inject(ProductService);

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: data => this.produits = data,
      error: () => this.produits = this.productService.getMockProducts()
    });
  }
  afficherDetails(produit: Produit): void { this.selectedProduct = produit; }
}
