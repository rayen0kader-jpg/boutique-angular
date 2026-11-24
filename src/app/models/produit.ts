
export class Produit {
  id: number;
  nom: string;
  prix: number;
  description: string;
  image: string;
  stock: number;
  solde: number;
  image2: string;
  isHovered: boolean;

  constructor(
    id: number,
    nom: string,
    prix: number,
    description: string,
    image: string,
    stock: number = 1,
    solde: number = 0,
    image2: string = '',
    isHovered: boolean = false
  ) {
    this.id = id;
    this.nom = nom;
    this.prix = prix;
    this.description = description;
    this.image = image;
    this.stock = stock;
    this.solde = solde;
    this.image2 = image2;
    this.isHovered = isHovered;
  }
}
