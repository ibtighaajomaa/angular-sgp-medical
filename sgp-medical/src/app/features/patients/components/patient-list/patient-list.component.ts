import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../models/patient.model';
import { PatientCardComponent } from '../patient-card/patient-card.component';
import { AuthService } from '../../../../core/services/auth.service';
import { AuditService } from '../../../../core/services/audit.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule, PatientCardComponent],
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.scss']
})
export class PatientListComponent implements OnInit {
  patients: Patient[] = [];
  showSensitiveData = false;

  constructor(
    private patientService: PatientService,
    private authService: AuthService,
    private auditService: AuditService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.patientService.patients$.subscribe(pts => {
      this.patients = pts;
    });
    this.showSensitiveData = this.authService.peutVoirDonneesSensibles();
  }

  onPatientSelected(patient: Patient): void {
    this.auditService.log('CONSULTATION_DOSSIER', patient.id);
    this.router.navigate(['/patients', patient.id]);
  }

  onUrgence(data: { patient: Patient; motif: string }): void {
    console.error('ALERTE URGENCE !!', data);
    this.auditService.log('URGENCE', data.patient.id, data.motif);
    this.patientService.modifierNiveauUrgence(data.patient.id, 'rouge');
  }

  trackByPatientId(index: number, patient: Patient): string {
    return patient.id;
  }
}
