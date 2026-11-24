
import { Produit } from './models/produit';

export const CATALOGUE: Produit[] = [
  new Produit(1, 'Ordinateur', 2500, 'Ordinateur portable', '/images/ordinateur.jpg', 9,50),
  new Produit(2, 'Téléphone', 1200, 'Téléphone intelligent', '/images/telephone.jpg',5,0),
  new Produit(3, 'Casque', 150, 'Casque audio', '/images/casque.jpg', 0,0),
  new Produit(4, 'Clavier', 80, '', '/images/clavier.jpg', 10,0 )]
