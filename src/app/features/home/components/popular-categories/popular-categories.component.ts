import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-popular-categories',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './popular-categories.component.html',
  styleUrl: './popular-categories.component.scss'
})
export class PopularCategoriesComponent {
  categories = [
    {
      name: 'Software Development',
      icon: 'code',
      count: '150+',
      color: '#3B82F6',
      queryParams: { query: 'Developer' }
    },
    {
      name: 'Design & UI/UX',
      icon: 'brush',
      count: '80+',
      color: '#EC4899',
      queryParams: { query: 'Designer' }
    },
    {
      name: 'Marketing & Sales',
      icon: 'trending-up',
      count: '95+',
      color: '#10B981',
      queryParams: { query: 'Marketing' }
    },
    {
      name: 'Finance & Accounts',
      icon: 'dollar-sign',
      count: '60+',
      color: '#F59E0B',
      queryParams: { query: 'Finance' }
    },
    {
      name: 'Healthcare & Biotech',
      icon: 'heart',
      count: '45+',
      color: '#EF4444',
      queryParams: { query: 'Healthcare' }
    },
    {
      name: 'Education & Training',
      icon: 'book',
      count: '40+',
      color: '#8B5CF6',
      queryParams: { query: 'Education' }
    },
    {
      name: 'Customer Support',
      icon: 'headphones',
      count: '70+',
      color: '#6366F1',
      queryParams: { query: 'Support' }
    },
    {
      name: 'Cloud & DevOps',
      icon: 'settings',
      count: '110+',
      color: '#0EA5E9',
      queryParams: { query: 'DevOps' }
    }
  ];
}
