
import { Component } from '@angular/core';
import { Produit } from '../../models/produit';
import { CATALOGUE } from '../../catalogue';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  private _title = 'Liste des produits';
  public get title() {
    return this._title;
  }
  public set title(value) {
    this._title = value;
  }
  produits: Produit[] = CATALOGUE;

  afficherDetails(produit: Produit): void {
    alert(produit.description);

    stock: Number ;
  }
}
