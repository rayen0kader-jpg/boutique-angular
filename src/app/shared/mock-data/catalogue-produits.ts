import { Produit } from '../models/produit';

export const CATALOGUE: Produit[] = [
  new Produit({ id: '1', nom: 'Ordinateur', prix: 2500, description: 'Ordinateur portable',
    image: 'images/ordinateur.jpg', image2: 'images/ordinateur2.jpg', categId: 'C1', stock: 9, solde: 50 }),
  new Produit({ id: '2', nom: 'Téléphone', prix: 1200, description: 'Téléphone intelligent',
    image: 'images/telephone.jpg', image2: 'images/telephone2.jpg', categId: 'C1', stock: 5, solde: 0 }),
  new Produit({ id: '3', nom: 'Casque', prix: 150, description: 'Casque audio',
    image: 'images/casque.jpg', image2: 'images/casque2.jpg', categId: 'C2', stock: 0, solde: 0 }),
  new Produit({ id: '4', nom: 'Clavier', prix: 80, description: '',
    image: 'images/clavier.jpg', image2: 'images/clavier2.jpg', categId: 'C2', stock: 10, solde: 30 }),
];
