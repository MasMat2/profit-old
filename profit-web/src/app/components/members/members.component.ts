import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <h2>Gestión de Miembros</h2>
      <p>Administra los miembros del centro de salud</p>
      <div class="coming-soon">
        <h3>🚧 En Desarrollo</h3>
        <p>Esta sección estará disponible próximamente</p>
      </div>
    </div>
  `,
  styles: [`
    .page-container {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    }
    .coming-soon {
      text-align: center;
      padding: 3rem;
      background: #f8fafc;
      border-radius: 8px;
      margin-top: 2rem;
    }
    .coming-soon h3 {
      color: #4c6ef5;
      margin: 0 0 1rem 0;
    }
  `]
})
export class MembersComponent {} 