import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-documents',
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.css']
})
export class DocumentsComponent implements OnInit, OnChanges {

  @Input() selectedClient: any;
  documents: any[] = [];
  allDocuments: any = { // Simulación de una "base de datos" de documentos
    'CF-1023': [
        { type: 'Contrato', name: 'Contrato_Membresia_Juan_Perez.pdf', uploadDate: '2023-01-15' },
        { type: 'Consentimiento', name: 'Consentimiento_Actividad_Fisica_Juan_Perez.pdf', uploadDate: '2023-01-15' },
    ],
    'CF-1024': [
        { type: 'Contrato', name: 'Contrato_Membresia_Maria_Lopez.pdf', uploadDate: '2023-03-22' },
    ],
    'CF-1025': [
       { type: 'Contrato', name: 'Contrato_Vencido_Carlos_Sanchez.pdf', uploadDate: '2022-11-30' },
       { type: 'Otro', name: 'Certificado_Medico_Carlos_Sanchez.jpg', uploadDate: '2023-09-01' }
    ]
  };


  constructor() { }

  ngOnInit(): void {
    this.loadClientDocuments();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedClient']) {
      this.loadClientDocuments();
    }
  }

  loadClientDocuments(): void {
    if (this.selectedClient && this.allDocuments[this.selectedClient.id]) {
      this.documents = this.allDocuments[this.selectedClient.id];
    } else {
      this.documents = [];
    }
  }
} 