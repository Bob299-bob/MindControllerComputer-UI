import { Routes } from '@angular/router';

import { DashboardComponent } from './components/dashboard/dashboard';
import { EegSignalComponent } from './components/eeg-signal/eeg-signal';
import { PredictionComponent } from './components/prediction/prediction';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'signals', component: EegSignalComponent },
  { path: 'prediction', component: PredictionComponent },
  { path: '**', redirectTo: '' },
];
