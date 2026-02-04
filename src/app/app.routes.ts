import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { LandsComponent } from './pages/lands/lands.component';
import { JobsComponent } from './pages/jobs/jobs.component';
import { TechniciansComponent } from './pages/technicians/technicians.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LandDetailComponent } from './pages/land-detail/land-detail.component';
import { JobDetailComponent } from './pages/job-detail/job-detail.component';
import { AddLandComponent } from './pages/add-land/add-land.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'lands', component: LandsComponent },
  { path: 'lands/new', component: AddLandComponent },
  { path: 'lands/edit/:id', component: AddLandComponent },
  { path: 'lands/:id', component: LandDetailComponent },
  { path: 'jobs', component: JobsComponent },
  { path: 'jobs/:id', component: JobDetailComponent },
  { path: 'technicians', component: TechniciansComponent },
  { path: 'dashboard', component: DashboardComponent },
];
