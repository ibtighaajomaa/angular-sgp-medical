import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';

export type AuditAction =
  | 'CONSULTATION_DOSSIER'
  | 'MODIFICATION_PATIENT'
  | 'CREATION_ORDONNANCE'
  | 'VIEW_SENSITIVE'
  | 'EXPORT_DONNEES'
  | 'SUPPRESSION_DONNEES'
  | 'URGENCE'
  | 'ACCES_REFUSE';

export interface AuditLog {
  timestamp: string;
  utilisateurId: string;
  utilisateurRole: string;
  action: AuditAction;
  patientId?: string;
  details?: string;
  adresseIP: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuditService {
  private readonly auditApiUrl = '/api/audit';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  log(action: AuditAction, patientId?: string, details?: string): void {
    const user = this.authService.getUtilisateurConnecte();
    const entree: AuditLog = {
      timestamp: new Date().toISOString(),
      utilisateurId: user?.id ?? 'inconnu',
      utilisateurRole: user?.role ?? 'inconnu',
      action,
      patientId,
      details,
      adresseIP: '127.0.0.1',
    };

    console.log('[AUDIT LOG]', entree);
    // In real app, we'd use this.http.post(this.auditApiUrl, entree).subscribe();
  }
}
