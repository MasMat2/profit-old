import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-clientes',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Lista de Clientes</h1>
    <p>Aquí se mostraría la lista de todos los clientes.</p>
  `
})
export class ListaClientesComponent {

} 