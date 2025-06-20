import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-documents',
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.css']
})
export class DocumentsComponent implements OnInit {

  documents: any[] = [];

  constructor() { }

  ngOnInit(): void {
    // This is mock data. In a real application, you would fetch this
    // based on the selected client.
    this.documents = [
      { type: 'Contrato', name: 'Contrato_Membresia_Juan_Perez.pdf', uploadDate: '2023-10-26' },
      { type: 'Consentimiento', name: 'Consentimiento_Actividad_Fisica.pdf', uploadDate: '2023-10-26' },
      { type: 'Otro', name: 'Certificado_Medico_2023.jpg', uploadDate: '2023-11-15' }
    ];
  }

} 