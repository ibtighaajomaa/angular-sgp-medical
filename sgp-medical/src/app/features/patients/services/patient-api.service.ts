import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, retry } from 'rxjs/operators';
import { Patient, ConstantesVitales } from '../models/patient.model';

@Injectable({ providedIn: 'root' })
export class PatientApiService {
  private readonly fhirBaseUrl = 'https://api.fhir.sante.gouv.fr/r4';

  constructor(private http: HttpClient) {}

  rechercherPatients(params: { nom?: string; prenom?: string }): Observable<Patient[]> {
    let httpParams = new HttpParams();
    if (params.nom) httpParams = httpParams.set('family', params.nom);
    if (params.prenom) httpParams = httpParams.set('given', params.prenom);

    return this.http.get<any>(`${this.fhirBaseUrl}/Patient`, {
      params: httpParams,
      headers: { Accept: 'application/fhir+json' }
    }).pipe(
      map(bundle => bundle.entry?.map((e: any) => this.fhirVersPatient(e.resource)) ?? []),
      retry(2),
      catchError(this.gererErreur)
    );
  }

  getDossierPatient(id: string): Observable<Patient> {
    return this.http.get<any>(`${this.fhirBaseUrl}/Patient/${id}`).pipe(
      map(fhir => this.fhirVersPatient(fhir)),
      catchError(this.gererErreur)
    );
  }

  private gererErreur(error: any): Observable<never> {
    let message = 'Erreur serveur inattendue';
    if (error.status === 0) message = 'Connexion impossible au serveur FHIR';
    if (error.status === 401) message = 'Session expirée';
    if (error.status === 403) message = 'Accès refusé';
    return throwError(() => new Error(message));
  }

  private fhirVersPatient(fhir: any): Patient {
    return {
      id: fhir.id,
      ins: fhir.identifier?.find((i: any) => i.system?.includes('1.2.250.1.213.1.4.8'))?.value ?? '',
      nom: fhir.name?.[0]?.family ?? '',
      prenom: fhir.name?.[0]?.given?.[0] ?? '',
      dateNaissance: fhir.birthDate ? new Date(fhir.birthDate) : new Date(),
      sexe: fhir.gender === 'male' ? 'M' : 'F',
      adresse: {
        ligne1: fhir.address?.[0]?.line?.[0] ?? '',
        codePostal: fhir.address?.[0]?.postalCode ?? '',
        ville: fhir.address?.[0]?.city ?? '',
        pays: fhir.address?.[0]?.country ?? 'France'
      },
      telephone: fhir.telecom?.find((t: any) => t.system === 'phone')?.value ?? '',
      medecinTraitantId: 'mock-med-1',
      statut: 'actif',
      allergies: [],
      antecedents: [],
      traitementEnCours: [],
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    };
  }
}
