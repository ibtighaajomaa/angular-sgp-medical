import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alert-banner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="banner" *ngIf="message" [class]="type">
      <span class="icon">🔔</span>
      <div class="msg">{{ message }}</div>
      <button (click)="message = ''">×</button>
    </div>
  `,
  styles: [`
    .banner {
      display: flex; gap: 12px; padding: 12px 20px; border-radius: 8px; margin-bottom: 24px;
      align-items: center; font-weight: 500; font-size: 0.95rem;
      &.urgent { background: #fee2e2; color: #b91c1c; border: 1px solid #fca5a5; }
      &.warning { background: #ffedd5; color: #9a3412; border: 1px solid #fdba74; }
      &.info { background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; }
      .msg { flex: 1; }
      button { background: none; border: none; cursor: pointer; color: inherit; font-size: 1.2rem; }
    }
  `]
})
export class AlertBannerComponent {
  @Input() message = '';
  @Input() type: 'urgent' | 'warning' | 'info' = 'info';
}
