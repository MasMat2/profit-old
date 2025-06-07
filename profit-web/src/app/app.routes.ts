import { Routes } from '@angular/router';
import { AdministracionComponent } from './components/administracion/administracion.component';
import { GestionPlanesComponent } from './components/gestion-planes/gestion-planes.component';
import { TablaClientesComponent } from './components/tabla-clientes/tabla-clientes.component';
import { CatalogosGeneralesComponent } from './components/catalogos-generales/catalogos-generales.component';
import { UsuariosRolesComponent } from './components/usuarios-roles/usuarios-roles.component';
import { ConfiguracionSistemaComponent } from './components/configuracion-sistema/configuracion-sistema.component';
import { ClienteDetalleComponent } from './components/cliente-detalle/cliente-detalle.component';

export const routes: Routes = [
  { path: '', redirectTo: 'clientes/tabla', pathMatch: 'full' },
  { path: 'administracion', component: AdministracionComponent },
  { path: 'administracion/gestion-planes', component: GestionPlanesComponent },
  { path: 'administracion/catalogos', component: CatalogosGeneralesComponent },
  { path: 'administracion/usuarios-roles', component: UsuariosRolesComponent },
  { path: 'administracion/configuracion', component: ConfiguracionSistemaComponent },
  { path: 'clientes/tabla', component: TablaClientesComponent },
  { path: 'clientes/crear', component: ClienteDetalleComponent },
  { path: 'clientes/detalle/:id', component: ClienteDetalleComponent },
  // Aquí puedes añadir las rutas para los otros submódulos
];
