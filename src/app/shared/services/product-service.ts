import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from '../models/produit';
import { CATALOGUE } from '../mock-data/catalogue-produits';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly apiUrl = 'http://localhost:3000/produits';
  constructor(private http: HttpClient) {}

  // Méthode locale conservée pour le TP9
  getMockProducts(): Produit[] { return CATALOGUE; }

  // Méthodes HTTP du TP11
  getProducts(): Observable<Produit[]> { return this.http.get<Produit[]>(this.apiUrl); }
  getProduct(id: string): Observable<Produit> { return this.http.get<Produit>(`${this.apiUrl}/${id}`); }
  addProduct(product: Produit): Observable<Produit> { return this.http.post<Produit>(this.apiUrl, product); }
  updateProduct(product: Produit): Observable<Produit> {
    return this.http.put<Produit>(`${this.apiUrl}/${product.id}`, product);
  }
  deleteProduct(id: string): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}
