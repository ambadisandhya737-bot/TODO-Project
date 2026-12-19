import { Routes } from '@angular/router';
import { LandingComponent } from './components/landing/landing.component';
import { TaskListComponent } from './components/task-list/task-list.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'tasks', component: TaskListComponent },
  { path: '**', redirectTo: '' },
];
