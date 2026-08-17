import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { JobService } from '../../services/job.service';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-post-job',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './post-job.component.html',
  styleUrl: './post-job.component.scss'
})
export class PostJobComponent implements OnInit {
  postJobForm!: FormGroup;
  isLoading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  categories = [
    'Software Engineering',
    'Frontend Development',
    'Backend Development',
    'Design & UX',
    'Data & AI',
    'Product Management',
    'DevOps & Cloud'
  ];

  jobTypes = [
    { label: 'Full Time', value: 'FULL_TIME' },
    { label: 'Part Time', value: 'PART_TIME' },
    { label: 'Contract', value: 'CONTRACT' },
    { label: 'Freelance', value: 'FREELANCE' }
  ];

  experienceLevels = [
    'Entry Level',
    'Mid Level',
    'Senior Level',
    'Lead / Executive'
  ];

  companySizes = [
    '1-50 employees',
    '50-200 employees',
    '200+ employees'
  ];

  constructor(
    private fb: FormBuilder,
    private jobService: JobService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    this.initForm(currentUser?.name || '');
  }

  initForm(companyName: string): void {
    this.postJobForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      companyName: [companyName, [Validators.required]],
      location: ['', [Validators.required]],
      category: ['Software Engineering', [Validators.required]],
      type: ['FULL_TIME', [Validators.required]],
      experience: ['Mid Level', [Validators.required]],
      salary: ['$100,000 - $130,000', [Validators.required]],
      companySize: ['50-200 employees'],
      companyLogo: [''],
      companyWebsite: [''],
      description: ['', [Validators.required, Validators.minLength(20)]],
      requirements: ['', [Validators.required]],
      responsibilities: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.postJobForm.invalid) {
      Object.keys(this.postJobForm.controls).forEach(key => {
        const control = this.postJobForm.get(key);
        control?.markAsTouched();
      });
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;
    this.successMessage = null;

    const formValue = this.postJobForm.value;

    const jobData = {
      ...formValue,
      requirements: formValue.requirements.split('\n').filter((r: string) => r.trim() !== '').join(';'),
      responsibilities: formValue.responsibilities.split('\n').filter((r: string) => r.trim() !== '').join(';')
    };

    this.jobService.createJob(jobData).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.successMessage = 'Job posted successfully! Redirecting to jobs page...';
        setTimeout(() => {
          this.router.navigate(['/find-job']);
        }, 1500);
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Post job error:', err);
        this.errorMessage = err.error?.message || 'Error posting job. Please verify your permissions and try again.';
      }
    });
  }
}
