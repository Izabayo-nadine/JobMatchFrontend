import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { JobService, Job } from '../../services/job.service';
import { ApplicationsService } from '../../../applications/services/applications.service';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-job-details',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './job-details.component.html',
  styleUrl: './job-details.component.scss'
})
export class JobDetailsComponent implements OnInit {
  job: Job | null = null;
  isLoading = true;
  isSaving = false;
  isApplying = false;
  showApplyModal = false;
  applyResume = '';
  applyCoverLetter = '';
  applySuccessMsg: string | null = null;
  applyErrMsg: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public jobService: JobService,
    private applicationsService: ApplicationsService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadJobDetails(id);
    }
  }

  loadJobDetails(id: string): void {
    this.isLoading = true;
    this.jobService.getJobById(id).subscribe({
      next: (job) => {
        this.job = job;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading job details:', err);
        this.isLoading = false;
      }
    });
  }

  toggleSaveJob(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/auth/login']);
      return;
    }
    if (!this.job) return;

    this.isSaving = true;
    if (this.job.saved) {
      this.jobService.unsaveJob(this.job.id).subscribe({
        next: () => {
          if (this.job) this.job.saved = false;
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    } else {
      this.jobService.saveJob(this.job.id).subscribe({
        next: () => {
          if (this.job) this.job.saved = true;
          this.isSaving = false;
        },
        error: () => this.isSaving = false
      });
    }
  }

  openApplyModal(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/auth/login']);
      return;
    }
    this.showApplyModal = true;
    this.applySuccessMsg = null;
    this.applyErrMsg = null;
  }

  closeApplyModal(): void {
    this.showApplyModal = false;
  }

  submitApplication(): void {
    if (!this.job || !this.applyResume.trim()) return;

    this.isApplying = true;
    this.applySuccessMsg = null;
    this.applyErrMsg = null;

    this.applicationsService.apply(this.job.id.toString(), this.applyResume.trim(), this.applyCoverLetter.trim()).subscribe({
      next: () => {
        this.isApplying = false;
        this.applySuccessMsg = 'Application submitted successfully!';
        setTimeout(() => {
          this.closeApplyModal();
        }, 1500);
      },
      error: (err) => {
        this.isApplying = false;
        this.applyErrMsg = err.error?.message || 'Error submitting application. You may have already applied.';
      }
    });
  }
}
