import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { JobService } from '../../../jobs/services/job.service';

interface FaqSection {
  title: string;
  content: string;
  isExpanded: boolean;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="about-container">
      <div class="page-header">
        <h1>About JobMatch</h1>
        <p class="breadcrumb"><a routerLink="/" style="color: #6b7280; text-decoration: none;">Home</a> / About</p>
      </div>

      <!-- Real Live Platform Stats -->
      <div class="stats-banner">
        <div class="stat-card">
          <div class="stat-icon">💼</div>
          <div class="stat-info">
            <h3>{{ stats.liveJobs | number }}</h3>
            <p>Live Jobs</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🏢</div>
          <div class="stat-info">
            <h3>{{ stats.companies | number }}</h3>
            <p>Active Employers</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">👥</div>
          <div class="stat-info">
            <h3>{{ stats.candidates | number }}</h3>
            <p>Talented Candidates</p>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📄</div>
          <div class="stat-info">
            <h3>{{ stats.totalApplications | number }}</h3>
            <p>Job Applications</p>
          </div>
        </div>
      </div>

      <div class="content-sections">
        <h2>Your Account</h2>
        <div class="faq-sections">
          <div class="faq-item" *ngFor="let section of accountSections; let i = index">
            <div class="faq-header" (click)="toggleSection(section)">
              <span>{{section.title}}</span>
              <button class="toggle-btn">
                {{section.isExpanded ? '×' : '+'}}
              </button>
            </div>
            <div class="faq-content" [class.expanded]="section.isExpanded">
              <p>{{section.content}}</p>
            </div>
          </div>
        </div>

        <h2>Employers and Jobs</h2>
        <div class="faq-sections">
          <div class="faq-item" *ngFor="let section of employerSections; let i = index">
            <div class="faq-header" (click)="toggleSection(section)">
              <span>{{section.title}}</span>
              <button class="toggle-btn">
                {{section.isExpanded ? '×' : '+'}}
              </button>
            </div>
            <div class="faq-content" [class.expanded]="section.isExpanded">
              <p>{{section.content}}</p>
            </div>
          </div>
        </div>

        <h2>Candidate & Resume</h2>
        <div class="faq-sections">
          <div class="faq-item" *ngFor="let section of candidateSections; let i = index">
            <div class="faq-header" (click)="toggleSection(section)">
              <span>{{section.title}}</span>
              <button class="toggle-btn">
                {{section.isExpanded ? '×' : '+'}}
              </button>
            </div>
            <div class="faq-content" [class.expanded]="section.isExpanded">
              <p>{{section.content}}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .about-container {
      max-width: 1380px;
      width: 100%;
      margin: 0 auto;
      padding: 2.5rem 1.5rem;
      box-sizing: border-box;
    }

    .page-header {
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #e5e7eb;
    }

    .page-header h1 {
      font-size: 2.25rem;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.02em;
      margin-bottom: 0.5rem;
    }

    .breadcrumb {
      color: #6b7280;
      font-size: 0.9rem;
    }

    .stats-banner {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .stat-card {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 1.25rem;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.04);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .stat-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.08);
    }

    .stat-icon {
      font-size: 2rem;
      width: 54px;
      height: 54px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #eff6ff;
      border-radius: 12px;
    }

    .stat-info h3 {
      font-size: 1.6rem;
      font-weight: 800;
      color: #0f172a;
      margin: 0 0 0.25rem 0;
      line-height: 1.1;
    }

    .stat-info p {
      color: #64748b;
      font-size: 0.9rem;
      font-weight: 600;
      margin: 0;
    }

    .content-sections {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    h2 {
      font-size: 1.4rem;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 1rem;
    }

    .faq-sections {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .faq-item {
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      overflow: hidden;
      background-color: #fff;
    }

    .faq-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.2rem;
      background-color: #fff;
      cursor: pointer;
      font-weight: 600;
      color: #1e293b;
    }

    .toggle-btn {
      background: none;
      border: none;
      font-size: 1.5rem;
      color: #64748b;
      cursor: pointer;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
    }

    .faq-content {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s ease-out;
      background-color: #f8fafc;
    }

    .faq-content.expanded {
      max-height: 500px;
      padding: 1.2rem;
      border-top: 1px solid #f1f5f9;
    }

    .faq-content p {
      color: #4b5563;
      line-height: 1.6;
      margin: 0;
    }
  `]
})
export class AboutComponent implements OnInit {
  stats = {
    liveJobs: 0,
    companies: 0,
    candidates: 0,
    totalApplications: 0
  };

  accountSections: FaqSection[] = [
    {
      title: 'How do I create an account?',
      content: 'Creating an account is simple. Click the "Sign Up" button, fill in your details, and verify your email address to get started.',
      isExpanded: false
    },
    {
      title: 'What are the benefits of having an account?',
      content: 'With an account, you can save jobs, track applications, receive job alerts, and maintain your professional profile.',
      isExpanded: false
    },
    {
      title: 'How do I reset my password?',
      content: 'Click "Forgot Password" on the login page, enter your email, and follow the instructions sent to your inbox.',
      isExpanded: false
    }
  ];

  employerSections: FaqSection[] = [
    {
      title: 'How do I post a job?',
      content: 'Sign in as an employer, click "Post a Job", fill in the job details, and publish your listing.',
      isExpanded: false
    },
    {
      title: 'What are the costs involved?',
      content: 'We offer various pricing plans for employers. Check our Pricing page for detailed information.',
      isExpanded: false
    },
    {
      title: 'How long do job posts stay active?',
      content: 'Job posts remain active for 30 days by default, but you can extend or remove them at any time.',
      isExpanded: false
    }
  ];

  candidateSections: FaqSection[] = [
    {
      title: 'How do I create a resume?',
      content: 'Use our resume builder tool to create a professional resume. Add your experience, skills, and education.',
      isExpanded: false
    },
    {
      title: 'Can I apply to multiple jobs?',
      content: 'Yes, you can apply to as many jobs as you like. Each application is tracked separately in your dashboard.',
      isExpanded: false
    },
    {
      title: 'How do I make my profile stand out?',
      content: 'Complete all sections of your profile, add a professional photo, and keep your skills and experience up to date.',
      isExpanded: false
    }
  ];

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.jobService.getPlatformStats().subscribe({
      next: (data) => {
        if (data) {
          this.stats = data;
        }
      },
      error: (err: any) => {
        console.error('Error fetching real platform stats:', err);
      }
    });
  }

  toggleSection(section: FaqSection): void {
    section.isExpanded = !section.isExpanded;
  }
}
