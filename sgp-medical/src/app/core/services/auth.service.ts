import { Injectable } from '@angular/core';

export interface User {
  id: string;
  nom: string;
  prenom: string;
  role: 'medecin' | 'infirmier' | 'admin' | 'patient';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: User | null = {
    id: '1',
    nom: 'BARBARIA',
    prenom: 'Sabri',
    role: 'medecin'
  };

  getToken(): string | null { return 'mock-jwt-token'; }
  getRole(): string { return this.currentUser?.role ?? 'inconnu'; }
  getUtilisateurConnecte(): User | null { return this.currentUser; }
  peutVoirDonneesSensibles(): boolean { return this.currentUser?.role === 'medecin'; }
  deconnecter(): void { this.currentUser = null; }
}
