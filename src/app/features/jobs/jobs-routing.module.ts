import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JobListComponent } from './components/job-list/job-list.component';
import { PostJobComponent } from './components/post-job/post-job.component';
import { JobDetailsComponent } from './components/job-details/job-details.component';

const routes: Routes = [
  {
    path: '',
    component: JobListComponent
  },
  {
    path: 'post-job',
    component: PostJobComponent
  },
  {
    path: 'details/:id',
    component: JobDetailsComponent
  },
  {
    path: ':id',
    component: JobDetailsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class JobsRoutingModule { }
