import { Routes } from '@angular/router';
import { ReservaListComponent } from '../components/reserva-list/reserva-list';

export const routes: Routes = [
    // Cuando la URL sea /reservas, muestra la tabla
  { path: 'reservas', component: ReservaListComponent },
  // Por defecto, redirige a /reservas
  { path: '', redirectTo: '/reservas', pathMatch: 'full' }
];
