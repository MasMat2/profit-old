import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

export interface MessageTemplate {
  id: number;
  nombre: string;
  tipo: 'whatsapp' | 'email' | 'both';
  categoria: 'custom' | 'plan_reminder' | 'payment_reminder' | 'welcome' | 'expiration' | 'promotion';
  asunto?: string;
  mensaje: string;
  variables?: any;
  activo: boolean;
  created_at?: Date;
  updated_at?: Date;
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
  sent_at?: Date;
  delivered_at?: Date;
  read_at?: Date;
  created_at?: Date;
  updated_at?: Date;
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
  scheduled_at?: Date;
  started_at?: Date;
  completed_at?: Date;
  created_by?: string;
  created_at?: Date;
  updated_at?: Date;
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
  scheduled_at?: Date;
  created_by?: string;
  client_ids?: number[]; // Lista específica de clientes
}

@Injectable()
export class CommunicationService {
  constructor(private prisma: PrismaService) {}

  // ==================== MESSAGE TEMPLATES ====================
  
  async getAllTemplates(): Promise<MessageTemplate[]> {
    return this.prisma.$queryRaw`
      SELECT * FROM message_templates 
      WHERE activo = true 
      ORDER BY categoria, nombre
    `;
  }

  async getTemplateById(id: number): Promise<MessageTemplate> {
    const templates = await this.prisma.$queryRaw<MessageTemplate[]>`
      SELECT * FROM message_templates WHERE id = ${id}
    `;
    return templates[0];
  }

  async getTemplatesByCategory(categoria: string): Promise<MessageTemplate[]> {
    return this.prisma.$queryRaw`
      SELECT * FROM message_templates 
      WHERE categoria = ${categoria} AND activo = true
      ORDER BY nombre
    `;
  }

  async createTemplate(template: Partial<MessageTemplate>): Promise<MessageTemplate> {
    const result = await this.prisma.$queryRaw<MessageTemplate[]>`
      INSERT INTO message_templates (nombre, tipo, categoria, asunto, mensaje, variables)
      VALUES (${template.nombre}, ${template.tipo}, ${template.categoria}, 
              ${template.asunto || null}, ${template.mensaje}, ${JSON.stringify(template.variables || [])}::jsonb)
      RETURNING *
    `;
    return result[0];
  }

  // ==================== MESSAGES ====================
  
  async sendMessage(dto: SendMessageDto): Promise<Message> {
    // Get client info
    const clients = await this.prisma.$queryRaw<any[]>`
      SELECT id, nombre, apellidos, email, telefono FROM clients WHERE id = ${dto.client_id}
    `;
    
    if (!clients || clients.length === 0) {
      throw new Error('Cliente no encontrado');
    }
    
    const client = clients[0];
    let destinatario = '';
    
    // Determine recipient
    if (dto.tipo === 'email') {
      if (!client.email) {
        throw new Error('El cliente no tiene email registrado');
      }
      destinatario = client.email;
    } else if (dto.tipo === 'whatsapp') {
      if (!client.telefono) {
        throw new Error('El cliente no tiene teléfono registrado');
      }
      destinatario = client.telefono;
    }

    // Replace variables in message if provided
    let finalMessage = dto.mensaje;
    if (dto.variables) {
      Object.keys(dto.variables).forEach(key => {
        const value = dto.variables?.[key] || '';
        finalMessage = finalMessage.replace(new RegExp(`{${key}}`, 'g'), value);
      });
    }

    // Create message record
    const result = await this.prisma.$queryRaw<Message[]>`
      INSERT INTO messages (client_id, template_id, tipo, destinatario, asunto, mensaje, estado, metadata)
      VALUES (${dto.client_id}, ${dto.template_id || null}, ${dto.tipo}, ${destinatario}, 
              ${dto.asunto || null}, ${finalMessage}, 'pending', ${JSON.stringify(dto.variables || {})}::jsonb)
      RETURNING *
    `;

    const message = result[0];

    // TODO: Integrate with actual WhatsApp/Email service provider
    // For now, simulate sending
    await this.simulateSendMessage(message.id);

    return message;
  }

  private async simulateSendMessage(messageId: number): Promise<void> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Update message as sent
    await this.prisma.$queryRaw`
      UPDATE messages 
      SET estado = 'sent', sent_at = CURRENT_TIMESTAMP 
      WHERE id = ${messageId}
    `;
  }

  async getMessagesByClient(clientId: number): Promise<Message[]> {
    return this.prisma.$queryRaw`
      SELECT * FROM messages 
      WHERE client_id = ${clientId}
      ORDER BY created_at DESC
    `;
  }

  async getAllMessages(limit: number = 100, offset: number = 0): Promise<any[]> {
    return this.prisma.$queryRaw`
      SELECT m.*, 
             c.nombre || ' ' || c.apellidos as client_name,
             mt.nombre as template_name
      FROM messages m
      LEFT JOIN clients c ON m.client_id = c.id
      LEFT JOIN message_templates mt ON m.template_id = mt.id
      ORDER BY m.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;
  }

  async getMessageStats(): Promise<any> {
    const stats = await this.prisma.$queryRaw<any[]>`
      SELECT 
        COUNT(*) as total,
        COUNT(CASE WHEN tipo = 'whatsapp' THEN 1 END) as whatsapp_count,
        COUNT(CASE WHEN tipo = 'email' THEN 1 END) as email_count,
        COUNT(CASE WHEN estado = 'sent' THEN 1 END) as sent_count,
        COUNT(CASE WHEN estado = 'delivered' THEN 1 END) as delivered_count,
        COUNT(CASE WHEN estado = 'failed' THEN 1 END) as failed_count,
        COUNT(CASE WHEN estado = 'pending' THEN 1 END) as pending_count
      FROM messages
    `;
    return stats[0];
  }

  async updateMessageStatus(messageId: number, estado: string, errorMessage?: string): Promise<void> {
    if (errorMessage) {
      await this.prisma.$queryRaw`
        UPDATE messages 
        SET estado = ${estado}, error_message = ${errorMessage}, updated_at = CURRENT_TIMESTAMP
        WHERE id = ${messageId}
      `;
    } else {
      const timeField = estado === 'sent' ? 'sent_at' : estado === 'delivered' ? 'delivered_at' : estado === 'read' ? 'read_at' : null;
      
      if (timeField) {
        await this.prisma.$queryRaw`
          UPDATE messages 
          SET estado = ${estado}, ${timeField} = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
          WHERE id = ${messageId}
        `;
      } else {
        await this.prisma.$queryRaw`
          UPDATE messages 
          SET estado = ${estado}, updated_at = CURRENT_TIMESTAMP
          WHERE id = ${messageId}
        `;
      }
    }
  }

  // ==================== CAMPAIGNS ====================
  
  async createCampaign(dto: CreateCampaignDto): Promise<Campaign> {
    // Create campaign
    const result = await this.prisma.$queryRaw<Campaign[]>`
      INSERT INTO campaigns (nombre, descripcion, template_id, tipo, filtros, scheduled_at, created_by, estado)
      VALUES (${dto.nombre}, ${dto.descripcion || null}, ${dto.template_id || null}, 
              ${dto.tipo}, ${JSON.stringify(dto.filtros || {})}::jsonb, 
              ${dto.scheduled_at || null}, ${dto.created_by || 'system'}, 
              ${dto.scheduled_at ? 'scheduled' : 'draft'})
      RETURNING *
    `;
    
    const campaign = result[0];

    // Add recipients
    let clientIds = dto.client_ids || [];
    
    // If no specific clients provided, use filters
    if (clientIds.length === 0 && dto.filtros) {
      clientIds = await this.getClientIdsByFilters(dto.filtros);
    }

    // Insert recipients
    for (const clientId of clientIds) {
      await this.prisma.$queryRaw`
        INSERT INTO campaign_recipients (campaign_id, client_id)
        VALUES (${campaign.id}, ${clientId})
      `;
    }

    // Update total recipients
    await this.prisma.$queryRaw`
      UPDATE campaigns SET total_recipients = ${clientIds.length} WHERE id = ${campaign.id}
    `;

    return campaign;
  }

  private async getClientIdsByFilters(filtros: any): Promise<number[]> {
    // Build query based on filters
    let query = 'SELECT DISTINCT c.id FROM clients c';
    const conditions: string[] = [];

    if (filtros.plan_id) {
      query += ' LEFT JOIN planes_clientes pc ON c.id = pc.client_id';
      conditions.push(`pc.plan_id = ${filtros.plan_id}`);
    }

    if (filtros.genero) {
      conditions.push(`c.genero = '${filtros.genero}'`);
    }

    if (filtros.estado) {
      conditions.push(`c.estado = '${filtros.estado}'`);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    const clients = await this.prisma.$queryRawUnsafe<{ id: number }[]>(query);
    return clients.map(c => c.id);
  }

  async getCampaigns(limit: number = 50, offset: number = 0): Promise<any[]> {
    return this.prisma.$queryRaw`
      SELECT c.*, mt.nombre as template_name
      FROM campaigns c
      LEFT JOIN message_templates mt ON c.template_id = mt.id
      ORDER BY c.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;
  }

  async getCampaignById(id: number): Promise<any> {
    const campaigns = await this.prisma.$queryRaw<any[]>`
      SELECT c.*, mt.nombre as template_name
      FROM campaigns c
      LEFT JOIN message_templates mt ON c.template_id = mt.id
      WHERE c.id = ${id}
    `;
    return campaigns[0];
  }

  async getCampaignRecipients(campaignId: number): Promise<any[]> {
    return this.prisma.$queryRaw`
      SELECT cr.*, c.nombre || ' ' || c.apellidos as client_name, c.telefono, c.email
      FROM campaign_recipients cr
      LEFT JOIN clients c ON cr.client_id = c.id
      WHERE cr.campaign_id = ${campaignId}
      ORDER BY cr.created_at
    `;
  }

  async sendCampaign(campaignId: number): Promise<void> {
    // Update campaign status
    await this.prisma.$queryRaw`
      UPDATE campaigns 
      SET estado = 'sending', started_at = CURRENT_TIMESTAMP 
      WHERE id = ${campaignId}
    `;

    // Get campaign and template
    const campaign = await this.getCampaignById(campaignId);
    const template = campaign.template_id ? await this.getTemplateById(campaign.template_id) : null;

    // Get recipients
    const recipients = await this.getCampaignRecipients(campaignId);

    let sentCount = 0;
    let failedCount = 0;

    // Send to each recipient
    for (const recipient of recipients) {
      try {
        // Determine message type(s) to send
        const types = campaign.tipo === 'both' ? ['whatsapp', 'email'] : [campaign.tipo];

        for (const tipo of types) {
          // Skip if client doesn't have required contact info
          if (tipo === 'email' && !recipient.email) continue;
          if (tipo === 'whatsapp' && !recipient.telefono) continue;

          const messageDto: SendMessageDto = {
            client_id: recipient.client_id,
            tipo: tipo as 'whatsapp' | 'email',
            template_id: campaign.template_id,
            mensaje: template ? template.mensaje : campaign.descripcion || '',
            asunto: template?.asunto,
            variables: {
              client_name: recipient.client_name
            }
          };

          const message = await this.sendMessage(messageDto);

          // Update recipient with message
          await this.prisma.$queryRaw`
            UPDATE campaign_recipients 
            SET message_id = ${message.id}, estado = 'sent', sent_at = CURRENT_TIMESTAMP
            WHERE id = ${recipient.id}
          `;
        }

        sentCount++;
      } catch (error) {
        failedCount++;
        await this.prisma.$queryRaw`
          UPDATE campaign_recipients 
          SET estado = 'failed', error_message = ${error.message}
          WHERE id = ${recipient.id}
        `;
      }
    }

    // Update campaign as completed
    await this.prisma.$queryRaw`
      UPDATE campaigns 
      SET estado = 'completed', 
          completed_at = CURRENT_TIMESTAMP,
          sent_count = ${sentCount},
          failed_count = ${failedCount},
          delivered_count = ${sentCount}
      WHERE id = ${campaignId}
    `;
  }

  async cancelCampaign(campaignId: number): Promise<void> {
    await this.prisma.$queryRaw`
      UPDATE campaigns 
      SET estado = 'cancelled', updated_at = CURRENT_TIMESTAMP
      WHERE id = ${campaignId}
    `;
  }
}
