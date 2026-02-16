import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommunicationService, Message, Campaign, MessageStats } from '@services/communication.service';
import { ClientService } from '@services/client.service';

@Component({
  selector: 'app-comunicacion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './comunicacion.component.html',
  styleUrls: ['./comunicacion.component.scss']
})
export class ComunicacionComponent implements OnInit {
  activeTab: 'messages' | 'campaigns' | 'stats' = 'messages';
  
  // Messages
  messages: Message[] = [];
  messagesLoading = false;
  messagesPage = 0;
  messagesLimit = 50;

  // Campaigns
  campaigns: Campaign[] = [];
  campaignsLoading = false;
  campaignsPage = 0;
  campaignsLimit = 20;

  // Stats
  stats: MessageStats | null = null;
  statsLoading = false;

  // Filters
  messageTypeFilter: 'all' | 'whatsapp' | 'email' = 'all';
  messageStatusFilter: 'all' | 'pending' | 'sent' | 'delivered' | 'failed' = 'all';
  campaignStatusFilter: 'all' | 'draft' | 'scheduled' | 'sending' | 'completed' | 'cancelled' = 'all';

  // Bulk messaging modal
  showBulkMessageModal = false;
  bulkMessageClients: any[] = [];

  constructor(
    private communicationService: CommunicationService,
    private clientService: ClientService
  ) {}

  ngOnInit() {
    this.loadMessages();
    this.loadStats();
  }

  // ==================== TAB NAVIGATION ====================
  
  switchTab(tab: 'messages' | 'campaigns' | 'stats') {
    this.activeTab = tab;
    
    if (tab === 'messages' && this.messages.length === 0) {
      this.loadMessages();
    } else if (tab === 'campaigns' && this.campaigns.length === 0) {
      this.loadCampaigns();
    } else if (tab === 'stats' && !this.stats) {
      this.loadStats();
    }
  }

  // ==================== MESSAGES ====================
  
  loadMessages() {
    this.messagesLoading = true;
    const offset = this.messagesPage * this.messagesLimit;

    this.communicationService.getAllMessages(this.messagesLimit, offset).subscribe({
      next: (messages) => {
        this.messages = messages;
        this.messagesLoading = false;
      },
      error: (err) => {
        console.error('Error loading messages:', err);
        this.messagesLoading = false;
      }
    });
  }

  getFilteredMessages(): Message[] {
    return this.messages.filter(msg => {
      const typeMatch = this.messageTypeFilter === 'all' || msg.tipo === this.messageTypeFilter;
      const statusMatch = this.messageStatusFilter === 'all' || msg.estado === this.messageStatusFilter;
      return typeMatch && statusMatch;
    });
  }

  onMessageTypeFilterChange() {
    // Messages are already loaded, just filter in UI
  }

  onMessageStatusFilterChange() {
    // Messages are already loaded, just filter in UI
  }

  nextMessagesPage() {
    this.messagesPage++;
    this.loadMessages();
  }

  prevMessagesPage() {
    if (this.messagesPage > 0) {
      this.messagesPage--;
      this.loadMessages();
    }
  }

  // ==================== CAMPAIGNS ====================
  
  loadCampaigns() {
    this.campaignsLoading = true;
    const offset = this.campaignsPage * this.campaignsLimit;

    this.communicationService.getCampaigns(this.campaignsLimit, offset).subscribe({
      next: (campaigns) => {
        this.campaigns = campaigns;
        this.campaignsLoading = false;
      },
      error: (err) => {
        console.error('Error loading campaigns:', err);
        this.campaignsLoading = false;
      }
    });
  }

  getFilteredCampaigns(): Campaign[] {
    if (this.campaignStatusFilter === 'all') {
      return this.campaigns;
    }
    return this.campaigns.filter(c => c.estado === this.campaignStatusFilter);
  }

  onCampaignStatusFilterChange() {
    // Campaigns are already loaded, just filter in UI
  }

  nextCampaignsPage() {
    this.campaignsPage++;
    this.loadCampaigns();
  }

  prevCampaignsPage() {
    if (this.campaignsPage > 0) {
      this.campaignsPage--;
      this.loadCampaigns();
    }
  }

  sendCampaign(campaignId: number) {
    if (!confirm('¿Estás seguro de enviar esta campaña?')) {
      return;
    }

    this.communicationService.sendCampaign(campaignId).subscribe({
      next: () => {
        alert('Campaña enviada exitosamente');
        this.loadCampaigns();
        this.loadStats();
      },
      error: (err) => {
        console.error('Error sending campaign:', err);
        alert('Error al enviar la campaña: ' + (err.error?.message || err.message));
      }
    });
  }

  cancelCampaign(campaignId: number) {
    if (!confirm('¿Estás seguro de cancelar esta campaña?')) {
      return;
    }

    this.communicationService.cancelCampaign(campaignId).subscribe({
      next: () => {
        alert('Campaña cancelada');
        this.loadCampaigns();
      },
      error: (err) => {
        console.error('Error canceling campaign:', err);
        alert('Error al cancelar la campaña');
      }
    });
  }

  viewCampaignDetails(campaign: Campaign) {
    // TODO: Open modal with campaign details and recipients
    console.log('View campaign details:', campaign);
  }

  // ==================== STATS ====================
  
  loadStats() {
    this.statsLoading = true;
    
    this.communicationService.getMessageStats().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.statsLoading = false;
      },
      error: (err) => {
        console.error('Error loading stats:', err);
        this.statsLoading = false;
      }
    });
  }

  // ==================== BULK MESSAGING ====================
  
  openBulkMessageModal() {
    this.showBulkMessageModal = true;
  }

  closeBulkMessageModal() {
    this.showBulkMessageModal = false;
  }

  // ==================== UTILITY METHODS ====================
  
  getMessageIcon(tipo: string): string {
    return tipo === 'whatsapp' ? 'fab fa-whatsapp' : 'fas fa-envelope';
  }

  getMessageStatusClass(estado: string): string {
    const classes: any = {
      'pending': 'status-pending',
      'sent': 'status-sent',
      'delivered': 'status-delivered',
      'failed': 'status-failed',
      'read': 'status-read'
    };
    return classes[estado] || '';
  }

  getMessageStatusText(estado: string): string {
    const texts: any = {
      'pending': 'Pendiente',
      'sent': 'Enviado',
      'delivered': 'Entregado',
      'failed': 'Fallido',
      'read': 'Leído'
    };
    return texts[estado] || estado;
  }

  getCampaignStatusClass(estado: string): string {
    const classes: any = {
      'draft': 'status-draft',
      'scheduled': 'status-scheduled',
      'sending': 'status-sending',
      'completed': 'status-completed',
      'cancelled': 'status-cancelled',
      'failed': 'status-failed'
    };
    return classes[estado] || '';
  }

  getCampaignStatusText(estado: string): string {
    const texts: any = {
      'draft': 'Borrador',
      'scheduled': 'Programada',
      'sending': 'Enviando',
      'completed': 'Completada',
      'cancelled': 'Cancelada',
      'failed': 'Fallida'
    };
    return texts[estado] || estado;
  }

  formatDate(dateString: string | undefined): string {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  truncateMessage(message: string, maxLength: number = 100): string {
    if (message.length <= maxLength) return message;
    return message.substring(0, maxLength) + '...';
  }

  getSuccessRate(): number {
    if (!this.stats || this.stats.total === 0) return 0;
    const successCount = parseInt(this.stats.delivered_count as any) + parseInt(this.stats.sent_count as any);
    return Math.round((successCount / parseInt(this.stats.total as any)) * 100);
  }
}
