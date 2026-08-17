import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { CandidatesRoutingModule } from './candidates-routing.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    CandidatesRoutingModule,
    HttpClientModule
  ],
  providers: []
})
export class CandidatesModule { }
