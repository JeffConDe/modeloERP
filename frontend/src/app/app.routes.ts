import { Routes } from '@angular/router';
import { OrdenesComponent } from './components/ordenes/ordenes';

export const routes: Routes = [

  // 1. Ruta por defecto: Redirección automáticamente a "/ordenes" apenas cargue la app
  { path: '', redirectTo: 'ordenes', pathMatch: 'full' },
  
  // 2. Ruta de nuestro módulo maestro-detalle
  { path: 'ordenes', component: OrdenesComponent }

];