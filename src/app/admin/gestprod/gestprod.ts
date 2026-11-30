import { Component, OnInit, inject } from '@angular/core';
import { ProductService } from '../../shared/services/product-service';
import { Produit } from '../../shared/models/produit';
import { ProductAdd } from '../product-add/product-add';

@Component({
  selector: 'app-gestprod',
  imports: [ProductAdd],
  templateUrl: './gestprod.html',
  styleUrl: './gestprod.css'
})
export class Gestprod implements OnInit {
  private service = inject(ProductService);
  produits: Produit[] = [];
  ngOnInit(): void { this.load(); }
  load(): void { this.service.getProducts().subscribe({ next: p => this.produits = p, error: () => this.produits = this.service.getMockProducts() }); }
  modifier(p: Produit): void {
    const valeur = prompt('Nouveau prix en DT :', String(p.prix));
    if (valeur === null) return;
    const prix = Number(valeur);
    if (!Number.isFinite(prix) || prix < 0) { alert('Prix invalide.'); return; }
    this.service.updateProduct({ ...p, prix }).subscribe({
      next: () => this.load(),
      error: () => alert('Modification impossible. Vérifiez json-server.')
    });
  }
  supprimer(id: string): void {
    if (!confirm('Supprimer ce produit ?')) return;
    this.service.deleteProduct(id).subscribe({ next: () => this.load(), error: () => alert('Impossible de supprimer : vérifiez que json-server est lancé.') });
  }
  ajouter(p: Produit): void {
    this.service.addProduct(p).subscribe({ next: () => this.load(), error: () => alert('Ajout impossible. Vérifiez json-server.') });
  }
}
