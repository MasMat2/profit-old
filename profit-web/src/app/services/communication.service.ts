import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MessageTemplate {
  id: number;
  nombre: string;
  tipo: 'whatsapp' | 'email' | 'both';
  categoria: 'custom' | 'plan_reminder' | 'payment_reminder' | 'welcome' | 'expiration' | 'promotion';
  asunto?: string;
  mensaje: string;
  variables?: string[];
  activo: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Message {
  id: number;
  client_id: number;
  template_id?: number;
  tipo: 'whatsapp' | 'email';
  destinatario: string;
  asunto?: string;
  mensaje: string;
  estado: 'pending' | 'sent' | 'delivered' | 'failed' | 'read';
  error_message?: string;
  external_id?: string;
  metadata?: any;
  sent_at?: string;
  delivered_at?: string;
  read_at?: string;
  created_at?: string;
  updated_at?: string;
  client_name?: string;
  template_name?: string;
}

export interface Campaign {
  id: number;
  nombre: string;
  descripcion?: string;
  template_id?: number;
  tipo: 'whatsapp' | 'email' | 'both';
  estado: 'draft' | 'scheduled' | 'sending' | 'completed' | 'cancelled' | 'failed';
  filtros?: any;
  total_recipients: number;
  sent_count: number;
  delivered_count: number;
  failed_count: number;
  scheduled_at?: string;
  started_at?: string;
  completed_at?: string;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
  template_name?: string;
}

export interface SendMessageDto {
  client_id: number;
  tipo: 'whatsapp' | 'email';
  template_id?: number;
  asunto?: string;
  mensaje: string;
  variables?: Record<string, string>;
}

export interface CreateCampaignDto {
  nombre: string;
  descripcion?: string;
  template_id?: number;
  tipo: 'whatsapp' | 'email' | 'both';
  filtros?: any;
  scheduled_at?: string;
  created_by?: string;
  client_ids?: number[];
}

export interface MessageStats {
  total: number;
  whatsapp_count: number;
  email_count: number;
  sent_count: number;
  delivered_count: number;
  failed_count: number;
  pending_count: number;
}

@Injectable({
  providedIn: 'root'
})
export class CommunicationService {
  private readonly apiUrl = 'http://localhost:3000/api/communication';

  constructor(private http: HttpClient) {}

  // ==================== MESSAGE TEMPLATES ====================
  
  getAllTemplates(): Observable<MessageTemplate[]> {
    return this.http.get<MessageTemplate[]>(`${this.apiUrl}/templates`);
  }

  getTemplateById(id: number): Observable<MessageTemplate> {
    return this.http.get<MessageTemplate>(`${this.apiUrl}/templates/${id}`);
  }

  getTemplatesByCategory(categoria: string): Observable<MessageTemplate[]> {
    return this.http.get<MessageTemplate[]>(`${this.apiUrl}/templates/category/${categoria}`);
  }

  createTemplate(template: Partial<MessageTemplate>): Observable<MessageTemplate> {
    return this.http.post<MessageTemplate>(`${this.apiUrl}/templates`, template);
  }

  // ==================== MESSAGES ====================
  
  sendMessage(dto: SendMessageDto): Observable<Message> {
    return this.http.post<Message>(`${this.apiUrl}/messages/send`, dto);
  }

  getMessagesByClient(clientId: number): Observable<Message[]> {
    return this.http.get<Message[]>(`${this.apiUrl}/messages/client/${clientId}`);
  }

  getAllMessages(limit: number = 100, offset: number = 0): Observable<Message[]> {
    return this.http.get<Message[]>(`${this.apiUrl}/messages`, {
      params: { limit: limit.toString(), offset: offset.toString() }
    });
  }

  getMessageStats(): Observable<MessageStats> {
    return this.http.get<MessageStats>(`${this.apiUrl}/messages/stats`);
  }

  updateMessageStatus(id: number, estado: string, errorMessage?: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/messages/${id}/status`, {
      estado,
      error_message: errorMessage
    });
  }

  // ==================== CAMPAIGNS ====================
  
  createCampaign(dto: CreateCampaignDto): Observable<Campaign> {
    return this.http.post<Campaign>(`${this.apiUrl}/campaigns`, dto);
  }

  getCampaigns(limit: number = 50, offset: number = 0): Observable<Campaign[]> {
    return this.http.get<Campaign[]>(`${this.apiUrl}/campaigns`, {
      params: { limit: limit.toString(), offset: offset.toString() }
    });
  }

  getCampaignById(id: number): Observable<Campaign> {
    return this.http.get<Campaign>(`${this.apiUrl}/campaigns/${id}`);
  }

  getCampaignRecipients(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/campaigns/${id}/recipients`);
  }

  sendCampaign(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/campaigns/${id}/send`, {});
  }

  cancelCampaign(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/campaigns/${id}/cancel`, {});
  }
}
