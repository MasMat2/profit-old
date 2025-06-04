import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {
  activeTab = 'parametros';

  tabs = [
    { id: 'parametros', label: 'Parámetros', icon: '⚙️' },
    { id: 'parametros-adicionales', label: 'Parámetros Adicionales', icon: '🔧' },
    { id: 'cumpleanos', label: 'Cumpleaños', icon: '🎂' },
    { id: 'correo', label: 'Conf. de Correo', icon: '📧' },
    { id: 'fondo', label: 'Fondo Publicitario', icon: '🖼️' },
    { id: 'concentrador', label: 'CONCENTRADOR WEB', icon: '🌐' },
    { id: 'control-accesos', label: 'Control de Accesos', icon: '🔐' },
    { id: 'datos-fiscales', label: 'Datos Fiscales', icon: '📋' },
    { id: 'cfdi', label: 'CFDI 3.3', icon: '🧾' }
  ];

  constructor() { }

  ngOnInit(): void { }

  setActiveTab(tabId: string): void {
    this.activeTab = tabId;
  }

  getActiveTabLabel(): string {
    const activeTabObj = this.tabs.find(tab => tab.id === this.activeTab);
    return activeTabObj ? activeTabObj.label : '';
  }
} 