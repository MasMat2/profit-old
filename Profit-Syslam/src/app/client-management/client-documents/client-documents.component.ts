import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-client-documents',
  templateUrl: './client-documents.component.html',
  styleUrls: ['./client-documents.component.css']
})
export class ClientDocumentsComponent implements OnInit {

  documents: any[] = [];

  constructor() { }

  ngOnInit(): void {
    // Datos de ejemplo. En un futuro, esto vendría de una búsqueda de cliente.
    this.documents = [
      { type: 'Contrato', name: 'Contrato_Membresia_Juan_Perez.pdf', uploadDate: '2023-10-26' },
      { type: 'Consentimiento', name: 'Consentimiento_Actividad_Fisica.pdf', uploadDate: '2023-10-26' },
      { type: 'Otro', name: 'Certificado_Medico_2023.jpg', uploadDate: '2023-11-15' }
    ];
  }

} 