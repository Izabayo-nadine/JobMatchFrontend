import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../../../shared/material.module';
import { ApplicationsService } from '../../../applications/services/applications.service';
import { JobService } from '../../../jobs/services/job.service';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-candidate-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, MaterialModule],
  templateUrl: './candidate-dashboard.component.html',
  styleUrls: ['./candidate-dashboard.component.scss'],
})
export class CandidateDashboardComponent implements OnInit {
  userName = 'Candidate';
  totalApplicationsCount = 0;
  shortlistedCount = 0;
  savedJobsCount = 0;
  profileCompletion = 85;

  recentApplications: any[] = [];
  savedJobs: any[] = [];
  isLoading = true;

  completionTasks = [
    { name: 'Create Account', completed: true },
    { name: 'Verify Credentials', completed: true },
    { name: 'Browse Tech Positions', completed: true },
    { name: 'Attach Resume & Profile', completed: true },
    { name: 'Submit First Application', completed: false }
  ];

  constructor(
    private applicationsService: ApplicationsService,
    private jobService: JobService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user && user.name) {
      this.userName = user.name;
    }
    this.loadRealStats();
  }

  loadRealStats(): void {
    this.isLoading = true;
    this.applicationsService.getUserApplications().subscribe({
      next: (apps) => {
        this.recentApplications = apps || [];
        this.totalApplicationsCount = this.recentApplications.length;
        this.shortlistedCount = this.recentApplications.filter(a =>
          a.status?.toLowerCase() === 'reviewed' || a.status?.toLowerCase() === 'shortlisted' || a.status?.toLowerCase() === 'accepted'
        ).length;
        if (this.totalApplicationsCount > 0) {
          this.completionTasks[4].completed = true;
          this.profileCompletion = 100;
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching applications:', err);
        this.isLoading = false;
      }
    });

    this.jobService.getSavedJobs().subscribe({
      next: (jobs) => {
        this.savedJobs = jobs || [];
        this.savedJobsCount = this.savedJobs.length;
      },
      error: (err) => {
        console.error('Error fetching saved jobs:', err);
      }
    });
  }

  handleImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    const companyInitial = img.alt?.split(' ')[0]?.charAt(0) || 'C';
    img.src = `https://placehold.co/100x100?text=${companyInitial}`;
  }

  removeSavedJob(jobId: string | number): void {
    this.jobService.unsaveJob(jobId).subscribe({
      next: () => {
        this.savedJobs = this.savedJobs.filter(job => job.id !== jobId);
        this.savedJobsCount = this.savedJobs.length;
      }
    });
  }
}
