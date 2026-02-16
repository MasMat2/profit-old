import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommunicationService, MessageTemplate, SendMessageDto } from '@services/communication.service';

@Component({
  selector: 'app-send-message-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './send-message-modal.component.html',
  styleUrls: ['./send-message-modal.component.scss']
})
export class SendMessageModalComponent {
  @Input() clientId!: number;
  @Input() clientName: string = '';
  @Input() clientEmail?: string;
  @Input() clientPhone?: string;
  @Output() close = new EventEmitter<void>();
  @Output() messageSent = new EventEmitter<void>();

  messageType: 'whatsapp' | 'email' = 'whatsapp';
  messageMode: 'custom' | 'template' = 'custom';
  
  templates: MessageTemplate[] = [];
  selectedTemplateId?: number;
  selectedTemplate?: MessageTemplate;
  
  customMessage = '';
  emailSubject = '';
  
  loading = false;
  error = '';
  success = false;

  templateVariables: { [key: string]: string } = {};

  constructor(private communicationService: CommunicationService) {}

  ngOnInit() {
    this.loadTemplates();
    this.initializeDefaultVariables();
  }

  initializeDefaultVariables() {
    this.templateVariables = {
      client_name: this.clientName
    };
  }

  loadTemplates() {
    this.communicationService.getAllTemplates().subscribe({
      next: (templates) => {
        // Filter templates based on current message type
        this.templates = templates.filter(t => 
          t.tipo === this.messageType || t.tipo === 'both'
        );
      },
      error: (err) => {
        console.error('Error loading templates:', err);
      }
    });
  }

  onMessageTypeChange() {
    // Reload templates for new message type
    this.loadTemplates();
    this.selectedTemplateId = undefined;
    this.selectedTemplate = undefined;
    this.error = '';
  }

  onTemplateModeChange() {
    this.error = '';
    this.selectedTemplateId = undefined;
    this.selectedTemplate = undefined;
  }

  onTemplateChange() {
    if (this.selectedTemplateId) {
      this.selectedTemplate = this.templates.find(t => t.id === this.selectedTemplateId);
      
      // Initialize template variables
      if (this.selectedTemplate?.variables) {
        const vars = typeof this.selectedTemplate.variables === 'string' 
          ? JSON.parse(this.selectedTemplate.variables)
          : this.selectedTemplate.variables;
        
        vars.forEach((varName: string) => {
          if (!this.templateVariables[varName]) {
            this.templateVariables[varName] = '';
          }
        });
        
        // Set default values
      if (!this.templateVariables['client_name']) {
        this.templateVariables['client_name'] = this.clientName;
      }  
      }

      if (this.selectedTemplate?.asunto) {
        this.emailSubject = this.selectedTemplate.asunto;
      }
    }
  }

  getTemplateVariables(): string[] {
    if (!this.selectedTemplate?.variables) return [];
    
    const vars = typeof this.selectedTemplate.variables === 'string'
      ? JSON.parse(this.selectedTemplate.variables)
      : this.selectedTemplate.variables;
    
    return Array.isArray(vars) ? vars : [];
  }

  getPreviewMessage(): string {
    if (this.messageMode === 'custom') {
      return this.customMessage;
    }

    if (!this.selectedTemplate) {
      return '';
    }

    let message = this.selectedTemplate.mensaje;
    
    // Replace variables
    Object.keys(this.templateVariables).forEach(key => {
      const value = this.templateVariables[key] || `{${key}}`;
      message = message.replace(new RegExp(`\\{${key}\\}`, 'g'), value);
    });

    return message;
  }

  canSend(): boolean {
    // Check if client has required contact info
    if (this.messageType === 'email' && !this.clientEmail) {
      return false;
    }
    if (this.messageType === 'whatsapp' && !this.clientPhone) {
      return false;
    }

    // Check message content
    if (this.messageMode === 'custom') {
      return this.customMessage.trim().length > 0;
    } else {
      return !!this.selectedTemplateId;
    }
  }

  getErrorMessage(): string {
    if (this.messageType === 'email' && !this.clientEmail) {
      return 'El cliente no tiene email registrado';
    }
    if (this.messageType === 'whatsapp' && !this.clientPhone) {
      return 'El cliente no tiene teléfono registrado';
    }
    return '';
  }

  sendMessage() {
    if (!this.canSend()) {
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = false;

    const dto: SendMessageDto = {
      client_id: this.clientId,
      tipo: this.messageType,
      mensaje: this.messageMode === 'custom' ? this.customMessage : this.selectedTemplate!.mensaje,
      template_id: this.messageMode === 'template' ? this.selectedTemplateId : undefined,
      variables: this.messageMode === 'template' ? this.templateVariables : undefined
    };

    if (this.messageType === 'email') {
      dto.asunto = this.messageMode === 'custom' ? this.emailSubject : this.selectedTemplate?.asunto || '';
    }

    this.communicationService.sendMessage(dto).subscribe({
      next: () => {
        this.success = true;
        this.loading = false;
        this.messageSent.emit();
        setTimeout(() => {
          this.closeModal();
        }, 1500);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Error al enviar el mensaje';
        console.error('Error sending message:', err);
      }
    });
  }

  closeModal() {
    this.close.emit();
  }
}
