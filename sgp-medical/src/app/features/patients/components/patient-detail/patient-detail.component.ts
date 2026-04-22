import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../models/patient.model';
import { AgePipe } from '../../../../shared/pipes/age.pipe';
import { InsFormatPipe } from '../../../../shared/pipes/ins-format.pipe';
import { AuditService } from '../../../../core/services/audit.service';

@Component({
  selector: 'app-patient-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, AgePipe, InsFormatPipe],
  templateUrl: './patient-detail.component.html',
  styleUrls: ['./patient-detail.component.scss']
})
export class PatientDetailComponent implements OnInit {
  patient: Patient | null = null;
  activeTab = 'dossier';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private patientService: PatientService,
    private auditService: AuditService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        const p = this.patientService.getPatientById(id);
        if (p) {
          this.patient = p;
          this.auditService.log('CONSULTATION_DOSSIER', id);
          this.patientService.definirPatientCourant(p);
        } else {
          this.router.navigate(['/patients']);
        }
      }
    });

    this.route.queryParamMap.subscribe(query => {
      this.activeTab = query.get('tab') || 'dossier';
    });
  }

  setTab(tab: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge'
    });
  }
}
