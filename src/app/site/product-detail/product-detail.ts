import { Component, Input } from '@angular/core';
import { Produit } from '../../shared/models/produit';

@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail {
  @Input() message = '';
  @Input() produit: Produit | null = null;
}
