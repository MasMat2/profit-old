import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-ticket',
  templateUrl: './ticket.component.html',
  styleUrls: ['./ticket.component.css']
})
export class TicketComponent implements OnInit {
  @Input() data: any;
  @Input() showPrintButton = true;
  currentDate: Date = new Date();

  constructor() { }

  ngOnInit(): void {
  }

  public printAsPopup(): void {
    const ticketContentElement = document.getElementById('ticket-to-print');
    if (!ticketContentElement) {
      console.error('Elemento del ticket no encontrado');
      return;
    }

    const stylesHtml = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
      .map(s => s.outerHTML).join('');

    const printWindow = window.open('', '_blank', 'width=380,height=700,scrollbars=yes,resizable=yes');
    
    if (printWindow) {
      printWindow.document.open();
      printWindow.document.write(`
        <html>
          <head>
            <title>Recibo de Venta</title>
            ${stylesHtml}
            <style>
              body { margin: 20px; -webkit-print-color-adjust: exact; }
              .ticket-container { max-width: 340px; margin: auto; }
              .print-button-container { display: none; }
            </style>
          </head>
          <body>
            ${ticketContentElement.innerHTML}
          </body>
        </html>
      `);
      printWindow.document.close();
      
      setTimeout(() => {
        printWindow.focus();
        printWindow.print();
        printWindow.close();
      }, 250);
    }
  }
} 