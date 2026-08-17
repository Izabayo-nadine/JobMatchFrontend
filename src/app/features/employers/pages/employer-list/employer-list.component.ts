import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { EmployerService, Employer } from '../../services/employer.service';

@Component({
  selector: 'app-employer-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './employer-list.component.html',
  styleUrls: ['./employer-list.component.scss']
})
export class EmployerListComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  private searchDebounce$ = new Subject<void>();

  // Search state
  searchQuery = '';
  locationQuery = '';

  // Pagination state
  currentPage = 1;
  itemsPerPage = 12;
  totalEmployers = 0;
  totalPages = 0;

  // Data
  employers: Employer[] = [];
  popularSearches: string[] = [
    'TechCorp',
    'CloudScale',
    'Software',
    'Engineering',
    'Data',
    'Remote'
  ];
  isLoading = false;

  constructor(private employerService: EmployerService) {
    this.searchDebounce$
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.currentPage = 1;
        this.loadEmployers();
      });
  }

  ngOnInit(): void {
    this.loadEmployers();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearch(): void {
    this.searchDebounce$.next();
  }

  onPopularSearch(tag: string): void {
    this.searchQuery = tag;
    this.onSearch();
  }

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadEmployers();
    }
  }

  getPageNumbers(): number[] {
    const totalPages = this.totalPages;
    const currentPage = this.currentPage;
    const pages: number[] = [];

    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    pages.push(1);

    if (currentPage > 3) {
      pages.push(-1);
    }

    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push(-1);
    }

    pages.push(totalPages);

    return pages;
  }

  private loadEmployers(): void {
    this.isLoading = true;

    this.employerService.searchEmployers({
      query: this.searchQuery,
      location: this.locationQuery,
      page: this.currentPage,
      limit: this.itemsPerPage
    })
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (response) => {
        this.employers = response.employers || [];
        this.totalEmployers = response.total || 0;
        this.totalPages = Math.max(1, Math.ceil(this.totalEmployers / this.itemsPerPage));
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading employers:', error);
        this.isLoading = false;
      }
    });
  }
}
