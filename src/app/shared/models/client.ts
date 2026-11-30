export class Client {
  id: string;
  nom: string;
  email: string;
  avatar: string; // chemin vers l'image de l'avatar

  constructor(args: Partial<Client> = {}) {
    this.id = args.id ?? '';
    this.nom = args.nom ?? 'Client';
    this.email = args.email ?? '';
    this.avatar = args.avatar ?? 'avatar-default.png';
  }
}
