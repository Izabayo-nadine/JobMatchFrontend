import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { EmployerService, Employer } from '../../services/employer.service';

@Component({
  selector: 'app-employer-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="employer-details-page" style="min-height: 100vh; background: #f8fafc; padding: 2.5rem 1.5rem;">
      <div style="max-width: 1380px; margin: 0 auto; width: 100%;">
        <!-- Breadcrumb -->
        <div style="margin-bottom: 1.5rem; color: #64748b; font-size: 0.9rem;">
          <a routerLink="/" style="color: #64748b; text-decoration: none;">Home</a> &bull;
          <a routerLink="/employers" style="color: #64748b; text-decoration: none;">Employers</a> &bull;
          <span style="color: #0f172a; font-weight: 600;">{{ employer?.name || 'Company Profile' }}</span>
        </div>

        <div *ngIf="isLoading" style="text-align: center; padding: 4rem; color: #64748b;">
          Loading company profile...
        </div>

        <div *ngIf="!isLoading && employer" style="display: grid; grid-template-columns: 1fr minmax(0, 340px); gap: 2rem; align-items: flex-start; box-sizing: border-box;">
          <!-- Main Content Left Column -->
          <div>
            <!-- Hero Header Banner -->
            <div style="background: white; border-radius: 16px; border: 1px solid #e2e8f0; padding: 2.5rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); margin-bottom: 2rem; display: flex; gap: 2rem; align-items: flex-start;">
              <img [src]="employer.logo || 'https://picsum.photos/200/200'" [alt]="employer.name" style="width: 100px; height: 100px; border-radius: 16px; object-fit: contain; border: 1px solid #e2e8f0; padding: 0.5rem; background: #fafafa;">
              <div style="flex: 1;">
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.5rem;">
                  <span style="background: #eff6ff; color: #2563eb; font-size: 0.8rem; font-weight: 700; padding: 0.25rem 0.75rem; border-radius: 9999px; text-transform: uppercase;">Verified Employer</span>
                  <span *ngIf="employer.featured" style="background: #fef3c7; color: #92400e; font-size: 0.8rem; font-weight: 700; padding: 0.25rem 0.75rem; border-radius: 9999px;">Featured</span>
                </div>
                <h1 style="font-size: 2.2rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem; letter-spacing: -0.02em;">{{ employer.name }}</h1>
                <p style="color: #64748b; font-size: 1.05rem; display: flex; align-items: center; gap: 1.25rem; flex-wrap: wrap;">
                  <span>📍 {{ employer.location || 'San Francisco, CA' }}</span>
                  <span>🏢 {{ employer.industry || 'Technology & Software' }}</span>
                  <span>✉️ {{ employer.email }}</span>
                </p>
              </div>
            </div>

            <!-- About / Description -->
            <div style="background: white; border-radius: 16px; border: 1px solid #e2e8f0; padding: 2.5rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); margin-bottom: 2rem;">
              <h2 style="font-size: 1.4rem; font-weight: 800; color: #0f172a; margin-bottom: 1rem;">About {{ employer.name }}</h2>
              <p style="color: #334155; line-height: 1.8; font-size: 1.05rem; white-space: pre-line;">{{ employer.description || 'Leading provider of innovative technology and enterprise cloud solutions.' }}</p>
            </div>

            <!-- Open Job Positions -->
            <div style="background: white; border-radius: 16px; border: 1px solid #e2e8f0; padding: 2.5rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h2 style="font-size: 1.4rem; font-weight: 800; color: #0f172a;">Open Positions</h2>
                <span style="background: #e0e7ff; color: #3730a3; font-weight: 700; padding: 0.35rem 0.85rem; border-radius: 9999px; font-size: 0.85rem;">{{ employer.jobs?.length || 0 }} Jobs Available</span>
              </div>

              <div *ngIf="!employer.jobs || employer.jobs.length === 0" style="color: #64748b; padding: 2rem; background: #f8fafc; border-radius: 12px; text-align: center; font-weight: 500;">
                No open job positions at the moment.
              </div>

              <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div *ngFor="let job of employer.jobs" style="padding: 1.5rem; border: 1px solid #e2e8f0; border-radius: 12px; display: flex; justify-content: space-between; align-items: center; background: #ffffff;">
                  <div>
                    <h3 style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin-bottom: 0.4rem;">{{ job.title }}</h3>
                    <p style="font-size: 0.9rem; color: #64748b; margin: 0;">📍 {{ job.location }} &bull; 💼 {{ job.type }} &bull; 💰 <strong>{{ job.salary }}</strong></p>
                  </div>
                  <a [routerLink]="['/find-job', job.id]" style="padding: 0.65rem 1.25rem; background: linear-gradient(135deg, #2563eb, #4f46e5); color: white; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 0.9rem; white-space: nowrap;">
                    View Job Details &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Sidebar Card -->
          <div style="background: white; border-radius: 16px; border: 1px solid #e2e8f0; padding: 2rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); position: sticky; top: 2rem;">
            <h3 style="font-size: 1.2rem; font-weight: 800; color: #0f172a; margin-bottom: 1.25rem; padding-bottom: 0.75rem; border-bottom: 1px solid #f1f5f9;">Company Summary</h3>
            
            <div style="display: flex; flex-direction: column; gap: 1.25rem; font-size: 0.95rem;">
              <div>
                <div style="color: #64748b; font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem;">Industry</div>
                <div style="color: #0f172a; font-weight: 700;">{{ employer.industry || 'Technology & Software' }}</div>
              </div>

              <div>
                <div style="color: #64748b; font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem;">Location</div>
                <div style="color: #0f172a; font-weight: 700;">{{ employer.location || 'San Francisco, CA' }}</div>
              </div>

              <div>
                <div style="color: #64748b; font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem;">Contact Email</div>
                <div style="color: #2563eb; font-weight: 600;">{{ employer.email }}</div>
              </div>

              <div>
                <div style="color: #64748b; font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem;">Active Openings</div>
                <div style="color: #059669; font-weight: 800; font-size: 1.1rem;">{{ employer.jobs?.length || 0 }} Positions</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class EmployerDetailsComponent implements OnInit {
  employer: Employer | null = null;
  isLoading = false;

  constructor(
    private route: ActivatedRoute,
    private employerService: EmployerService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isLoading = true;
      this.employerService.getEmployerById(id).subscribe({
        next: (emp) => {
          this.employer = emp;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error loading employer details:', err);
          this.isLoading = false;
        }
      });
    }
  }
}
