export class Produit {
  id: string;
  nom: string;
  image: string; // chemin vers l'image principale
  image2: string; // chemin vers la 2e image (affichée au survol)
  prix: number;
  description: string;
  categId: string;
  stock: number;
  solde: number; // pourcentage de réduction (0 = pas de solde)
  isHovered: boolean;

  constructor(args: Partial<Produit> = {}) {
    this.id = args.id ?? '';
    this.nom = args.nom ?? 'Produit';
    this.image = args.image ?? 'default.png';
    this.image2 = args.image2 ?? this.image;
    this.prix = args.prix ?? 0;
    this.description = args.description ?? '';
    this.categId = args.categId ?? '';
    this.stock = args.stock ?? 0;
    this.solde = args.solde ?? 0;
    this.isHovered = args.isHovered ?? false;
  }
}
