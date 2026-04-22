import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Patient } from '../../models/patient.model';
import { AgePipe } from '../../../../shared/pipes/age.pipe';
import { InsFormatPipe } from '../../../../shared/pipes/ins-format.pipe';

@Component({
  selector: 'app-patient-card',
  standalone: true,
  imports: [CommonModule, AgePipe, InsFormatPipe],
  templateUrl: './patient-card.component.html',
  styleUrls: ['./patient-card.component.scss']
})
export class PatientCardComponent {
  @Input({ required: true }) patient!: Patient;
  @Input() showSensitiveData = false;

  @Output() patientSelected = new EventEmitter<Patient>();
  @Output() urgenceSignalee = new EventEmitter<{ patient: Patient; motif: string }>();

  get initialles(): string {
    return `${this.patient.prenom[0]}${this.patient.nom[0]}`.toUpperCase();
  }

  selectionnerPatient(): void {
    this.patientSelected.emit(this.patient);
  }

  signalerUrgence(motif: string): void {
    this.urgenceSignalee.emit({ patient: this.patient, motif });
  }
}
