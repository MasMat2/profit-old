import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../services/client.service';
import { firstValueFrom } from 'rxjs';
import { SharedModalComponent } from '../shared/shared-modal/shared-modal.component';
import { ClientDetailComponent } from './client-detail/client-detail.component';
import { SendMessageModalComponent } from '../../components/send-message-modal/send-message-modal.component';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, SharedModalComponent, ClientDetailComponent, SendMessageModalComponent],
  selector: 'app-client-management',
  templateUrl: './client-management.component.html',
  styleUrls: ['./client-management.component.css']
})
export class ClientManagementComponent implements OnInit {

  isModalOpen = false;
  selectedClientEmail: string = '';
  
  // Messaging
  showMessageModal = false;
  selectedClientForMessage: any = null;

  activeTab: 'details' | 'documents' | 'history' = 'details';
  clients: any[] = [];
  filteredClients: any[] = [];
  searchTerm: string = '';
  
  constructor(private clientService: ClientService) { }

  async ngOnInit(): Promise<void> {
    await this.filterClients();
  }

  async filterClients(): Promise<void> {
    this.clients = await firstValueFrom(this.clientService.obtenerClientes());
    this.filteredClients = this.clients;
  }

  viewClientContract(): void {
    this.activeTab = 'documents';
  }

  // --- Lógica del Modal de Usuario ---
  public openModal(email: string) {
    this.selectedClientEmail = email;
    this.isModalOpen = true;
  }

  public closeModal() {
    this.isModalOpen = false;
    this.filterClients();
  }

  // --- Messaging Methods ---
  openMessageModal(client: any) {
    this.selectedClientForMessage = client;
    this.showMessageModal = true;
  }

  closeMessageModal() {
    this.showMessageModal = false;
    this.selectedClientForMessage = null;
  }

  onMessageSent() {
    console.log('Message sent successfully');
    // Could show a toast notification here
  }


} 