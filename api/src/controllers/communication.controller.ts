import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { CommunicationService, SendMessageDto, CreateCampaignDto } from '../services/communication.service';

@Controller('api/communication')
export class CommunicationController {
  constructor(private readonly communicationService: CommunicationService) {}

  // ==================== MESSAGE TEMPLATES ====================
  
  @Get('templates')
  async getAllTemplates() {
    return this.communicationService.getAllTemplates();
  }

  @Get('templates/:id')
  async getTemplateById(@Param('id') id: string) {
    return this.communicationService.getTemplateById(parseInt(id));
  }

  @Get('templates/category/:categoria')
  async getTemplatesByCategory(@Param('categoria') categoria: string) {
    return this.communicationService.getTemplatesByCategory(categoria);
  }

  @Post('templates')
  async createTemplate(@Body() template: any) {
    return this.communicationService.createTemplate(template);
  }

  // ==================== MESSAGES ====================
  
  @Post('messages/send')
  async sendMessage(@Body() dto: SendMessageDto) {
    return this.communicationService.sendMessage(dto);
  }

  @Get('messages/client/:clientId')
  async getMessagesByClient(@Param('clientId') clientId: string) {
    return this.communicationService.getMessagesByClient(parseInt(clientId));
  }

  @Get('messages')
  async getAllMessages(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string
  ) {
    return this.communicationService.getAllMessages(
      limit ? parseInt(limit) : 100,
      offset ? parseInt(offset) : 0
    );
  }

  @Get('messages/stats')
  async getMessageStats() {
    return this.communicationService.getMessageStats();
  }

  @Put('messages/:id/status')
  async updateMessageStatus(
    @Param('id') id: string,
    @Body() body: { estado: string; error_message?: string }
  ) {
    return this.communicationService.updateMessageStatus(
      parseInt(id),
      body.estado,
      body.error_message
    );
  }

  // ==================== CAMPAIGNS ====================
  
  @Post('campaigns')
  async createCampaign(@Body() dto: CreateCampaignDto) {
    return this.communicationService.createCampaign(dto);
  }

  @Get('campaigns')
  async getCampaigns(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string
  ) {
    return this.communicationService.getCampaigns(
      limit ? parseInt(limit) : 50,
      offset ? parseInt(offset) : 0
    );
  }

  @Get('campaigns/:id')
  async getCampaignById(@Param('id') id: string) {
    return this.communicationService.getCampaignById(parseInt(id));
  }

  @Get('campaigns/:id/recipients')
  async getCampaignRecipients(@Param('id') id: string) {
    return this.communicationService.getCampaignRecipients(parseInt(id));
  }

  @Post('campaigns/:id/send')
  async sendCampaign(@Param('id') id: string) {
    await this.communicationService.sendCampaign(parseInt(id));
    return { message: 'Campaña enviada exitosamente' };
  }

  @Put('campaigns/:id/cancel')
  async cancelCampaign(@Param('id') id: string) {
    await this.communicationService.cancelCampaign(parseInt(id));
    return { message: 'Campaña cancelada' };
  }
}
