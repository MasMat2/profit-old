import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parameters-tab',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './parameters-tab.component.html',
  styleUrls: ['./parameters-tab.component.scss']
})
export class ParametersTabComponent implements OnInit {
  // Negocio Information
  businessInfo = {
    name: 'GYM DE PRUEBA',
    address: 'DIRECCION',
    colony: 'COLONIA',
    city: 'CIUDAD, ESTADO',
    phone: 'MI TELEFONO',
    branchNumber: 1
  };

  // General Parameters
  generalParams = {
    printTicket: false,
    printCopies: false,
    copiesCount: 1,
    askToPrint: false,
    ticketLegend: 'NUESTRO COMPROMISO ES SERVIR LE',
    hasDrawer: false,
    directToMiniPrinter: false,
    directToCOM1: false,
    openCommand: '???Chr(27) + "p" + Chr(0) + Chr(25) + Chr(255)',
    playSound: true,
    packageVisits: false,
    packageAccumulate: false,
    roundCents: true,
    packageTolerance: 0,
    packageValidDays: 16,
    notifyMembersFaults: false,
    memberFaultsLimit: 15
  };

  // Payment Control
  paymentControl = {
    paymentMethod: 'monthly', // 'monthly', 'advance', 'onPaymentDay'
    discountDays: 3,
    generateMonthlyPayments: true,
    generateExistingPayments: false
  };

  // Socio Consecutive
  socioConsecutive = {
    ticketConsecutive: true,
    generalConsecutive: false
  };

  // Member Registration
  memberRegistration = {
    method: 'cardAndId', // 'cardOnly', 'cardAndId', 'idOnly'
    automaticFingerprint: false
  };

  // Auto-increment
  autoIncrement = true;

  constructor() { }

  ngOnInit(): void { }

  onBusinessInfoChange(): void {
    // Handle business info changes
    console.log('Business info updated:', this.businessInfo);
  }

  onGeneralParamsChange(): void {
    // Handle general parameters changes
    console.log('General params updated:', this.generalParams);
  }

  onPaymentControlChange(): void {
    // Handle payment control changes
    console.log('Payment control updated:', this.paymentControl);
  }

  openCommand(): void {
    // Handle open command
    console.log('Opening with command:', this.generalParams.openCommand);
  }
} 