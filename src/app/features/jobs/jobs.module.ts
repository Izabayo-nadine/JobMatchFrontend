import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { JobsRoutingModule } from './jobs-routing.module';
import { JobService } from './services/job.service';
import { JobListComponent } from './components/job-list/job-list.component';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    JobsRoutingModule,
    JobListComponent
  ],
  providers: [
    JobService
  ]
})
export class JobsModule { }
