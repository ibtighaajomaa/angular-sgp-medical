import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, distinctUntilChanged } from 'rxjs/operators';
import { Patient, NiveauUrgence } from '../models/patient.model';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private patientsSubject = new BehaviorSubject<Patient[]>([
    {
      id: '1',
      ins: '185061207504701',
      nom: 'DUPONT',
      prenom: 'Jean',
      dateNaissance: new Date('1985-06-12'),
      sexe: 'M',
      groupeSanguin: 'O+',
      adresse: {
        ligne1: '10 rue de la Paix',
        codePostal: '75001',
        ville: 'Paris',
        pays: 'France'
      },
      telephone: '0123456789',
      medecinTraitantId: 'med1',
      statut: 'actif',
      niveauUrgence: 'vert',
      allergies: [
        { substance: 'Penicilline', reaction: 'Urticaire', severite: 'moderee', dateDeclaration: new Date() }
      ],
      antecedents: ['HTA', 'Diabete type 2'],
      traitementEnCours: ['Metformine', 'Ramipril'],
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    },
    {
        id: '2',
        ins: '290071308012345',
        nom: 'DURAND',
        prenom: 'Marie',
        dateNaissance: new Date('1990-07-13'),
        sexe: 'F',
        groupeSanguin: 'AB-',
        adresse: {
          ligne1: '25 avenue Gabriel',
          codePostal: '75008',
          ville: 'Paris',
          pays: 'France'
        },
        telephone: '0612345678',
        medecinTraitantId: 'med1',
        statut: 'actif',
        niveauUrgence: 'orange',
        allergies: [],
        antecedents: [],
        traitementEnCours: [],
        dateCreation: new Date(),
        dateDerniereModification: new Date()
      }
  ]);

  private patientCourantSubject = new BehaviorSubject<Patient | null>(null);

  readonly patients$ = this.patientsSubject.asObservable();
  readonly patientCourant$ = this.patientCourantSubject.asObservable();

  readonly patientsUrgents$ = this.patients$.pipe(
    map(pts => pts.filter(p => p.niveauUrgence === 'rouge' || p.niveauUrgence === 'orange')),
    distinctUntilChanged()
  );

  getPatients(): Patient[] {
    return [...this.patientsSubject.getValue()];
  }

  getPatientById(id: string): Patient | undefined {
    return this.patientsSubject.getValue().find(p => p.id === id);
  }

  definirPatientCourant(patient: Patient | null): void {
    this.patientCourantSubject.next(patient);
  }

  ajouterPatient(patient: Omit<Patient, 'id' | 'dateCreation' | 'dateDerniereModification'>): void {
    const nouveau: Patient = {
      ...patient,
      id: crypto.randomUUID(),
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    };
    const current = this.patientsSubject.getValue();
    this.patientsSubject.next([...current, nouveau]);
  }

  mettreAJourPatient(updated: Patient): void {
    const patients = this.patientsSubject.getValue().map(
      p => p.id === updated.id ? { ...updated, dateDerniereModification: new Date() } : p
    );
    this.patientsSubject.next(patients);
  }

  modifierNiveauUrgence(id: string, niveau: NiveauUrgence): void {
    const patient = this.getPatientById(id);
    if (patient) this.mettreAJourPatient({ ...patient, niveauUrgence: niveau });
  }
}
