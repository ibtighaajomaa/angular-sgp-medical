import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.scss']
})
export class PatientFormComponent implements OnInit {
  patientForm!: FormGroup;
  modeEdition = false;
  patientId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.patientId = this.route.snapshot.paramMap.get('id');
    const patientExistant = this.patientId ? this.patientService.getPatientById(this.patientId) : null;
    this.modeEdition = !!patientExistant;

    this.initForm(patientExistant);
  }

  private initForm(patient?: Patient | null): void {
    this.patientForm = this.fb.group({
      nom: [patient?.nom || '', [Validators.required, Validators.minLength(2)]],
      prenom: [patient?.prenom || '', [Validators.required, Validators.minLength(2)]],
      dateNaissance: [patient?.dateNaissance ? new Date(patient.dateNaissance).toISOString().substring(0, 10) : null, [Validators.required, this.validateurDatePassee]],
      sexe: [patient?.sexe || '', Validators.required],
      ins: [patient?.ins || '', [Validators.required, Validators.pattern(/^[12][0-9]{12}$/)]],
      telephone: [patient?.telephone || '', [Validators.required, Validators.pattern(/^0[1-9](\s?\d{2}){4}$/)]],
      email: [patient?.email || '', [Validators.email]],
      adresse: this.fb.group({
        ligne1: [patient?.adresse.ligne1 || '', Validators.required],
        ligne2: [patient?.adresse.ligne2 || ''],
        codePostal: [patient?.adresse.codePostal || '', [Validators.required, Validators.pattern(/^\d{5}$/)]],
        ville: [patient?.adresse.ville || '', Validators.required],
        pays: [patient?.adresse.pays || 'France', Validators.required]
      }),
      groupeSanguin: [patient?.groupeSanguin || ''],
      medecinTraitantId: [patient?.medecinTraitantId || 'med1', Validators.required],
      antecedents: this.fb.array(patient?.antecedents.map(a => this.fb.control(a, Validators.required)) || []),
      allergies: this.fb.array(patient?.allergies.map(a => this.fb.group({
        substance: [a.substance, Validators.required],
        reaction: [a.reaction, Validators.required],
        severite: [a.severite, Validators.required],
        dateDeclaration: [new Date(a.dateDeclaration).toISOString().substring(0, 10), Validators.required]
      })) || [])
    });
  }

  get antecedents(): FormArray { return this.patientForm.get('antecedents') as FormArray; }
  get allergies(): FormArray { return this.patientForm.get('allergies') as FormArray; }

  ajouterAntecedent(valeur = ''): void {
    this.antecedents.push(this.fb.control(valeur, Validators.required));
  }

  ajouterAllergie(): void {
    this.allergies.push(this.fb.group({
      substance: ['', Validators.required],
      reaction: ['', Validators.required],
      severite: ['moderee', Validators.required],
      dateDeclaration: [new Date().toISOString().substring(0, 10), Validators.required]
    }));
  }

  validateurDatePassee(ctrl: AbstractControl) {
    if (!ctrl.value) return null;
    return new Date(ctrl.value) < new Date() ? null : { dateAvenir: true };
  }

  onSoumettre(): void {
    if (this.patientForm.valid) {
      const pData = this.patientForm.value;
      if (this.modeEdition) {
        this.patientService.mettreAJourPatient({ ...pData, id: this.patientId });
      } else {
        this.patientService.ajouterPatient(pData);
      }
      this.router.navigate(['/patients']);
    } else {
      this.patientForm.markAllAsTouched();
    }
  }
}
