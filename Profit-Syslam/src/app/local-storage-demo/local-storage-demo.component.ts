import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-local-storage-demo',
  templateUrl: './local-storage-demo.component.html',
  styleUrls: ['./local-storage-demo.component.css']
})
export class LocalStorageDemoComponent implements OnInit {

  dataToSave: string = '';
  retrievedData: string | null = '';
  storageKey: string = 'miDatoDePrueba';

  constructor() { }

  ngOnInit(): void {
    this.loadData();
  }

  saveData(): void {
    if (this.dataToSave) {
      localStorage.setItem(this.storageKey, this.dataToSave);
      alert('¡Dato guardado exitosamente!');
      this.loadData();
      this.dataToSave = ''; // Limpiar el campo de entrada
    } else {
      alert('Por favor, ingresa un dato para guardar.');
    }
  }

  loadData(): void {
    this.retrievedData = localStorage.getItem(this.storageKey);
  }

  clearData(): void {
    localStorage.removeItem(this.storageKey);
    this.retrievedData = null;
    alert('¡Dato eliminado!');
  }
}
