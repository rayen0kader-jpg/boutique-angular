
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Produit } from '../../shared/models/produit';

@Component({
  selector: 'app-product-add',
  imports: [ReactiveFormsModule],
  templateUrl: './product-add.html',
  styleUrl: './product-add.css'
})
export class ProductAdd {

  @Output() productCreated = new EventEmitter<Produit>();

  private fb = inject(FormBuilder);

  form = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(2)]],
    prix: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    description: [''],
    image: ['images/ordinateur.jpg'],
    image2: ['images/ordinateur2.jpg'],
    categId: ['C1'],
    solde: [0, [Validators.min(0), Validators.max(100)]]
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const v = this.form.getRawValue();

    const product = new Produit({
      id: Date.now().toString(),
      nom: v.nom ?? '',
      prix: Number(v.prix),
      stock: Number(v.stock),
      description: v.description ?? '',
      image: v.image ?? '',
      image2: v.image2 ?? '',
      categId: v.categId ?? 'C1',
      solde: Number(v.solde ?? 0)
    });

    this.productCreated.emit(product);

    this.form.reset({
      nom: '',
      prix: 0,
      stock: 0,
      description: '',
      image: 'images/ordinateur.jpg',
      image2: 'images/ordinateur2.jpg',
      categId: 'C1',
      solde: 0
    });
  }
}
