import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApplicationsService, Application } from '../../services/applications.service';

@Component({
  selector: 'app-application-list',
  templateUrl: './application-list.component.html',
  styleUrls: ['./application-list.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class ApplicationListComponent implements OnInit {
  applications: Application[] = [];
  filterStatus: string = 'all';
  isLoading = false;

  constructor(private applicationsService: ApplicationsService) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  filterApplications(status: string): void {
    this.filterStatus = status;
  }

  getFilteredApplications(): Application[] {
    if (this.filterStatus === 'all') {
      return this.applications;
    }
    return this.applications.filter(a => a.status.toLowerCase() === this.filterStatus.toLowerCase());
  }

  private loadApplications(): void {
    this.isLoading = true;
    this.applicationsService.getUserApplications()
      .subscribe({
        next: (applications) => {
          this.applications = applications;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error loading applications:', err);
          this.isLoading = false;
        }
      });
  }
}