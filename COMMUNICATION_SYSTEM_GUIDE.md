# Communication System - Setup & Usage Guide

## Overview

The Communication System allows you to send WhatsApp messages and emails to clients, both individually from client management and in bulk campaigns from the dedicated Comunicacion section.

## Features

### ✅ Individual Messaging
- Send WhatsApp or Email messages to individual clients from Client Management
- Custom messages or pre-defined templates
- Template variable support (e.g., {client_name}, {plan_name})
- Real-time message status tracking

### ✅ Bulk Campaigns
- Create and manage bulk messaging campaigns
- Filter recipients by criteria (plan, status, etc.)
- Schedule campaigns for later
- Track campaign progress and statistics

### ✅ Message Templates
- Pre-configured message templates
- Support for both WhatsApp and Email
- Variable replacement for personalization
- Categories: welcome, payment_reminder, plan_reminder, expiration, promotion, custom

### ✅ Communication Dashboard
- View all sent messages with filters
- Campaign management interface
- Statistics and success rates
- Message history per client

## Database Setup

### Step 1: Run SQL Migrations

Execute the following SQL files in order:

```bash
# 1. Create message templates table
psql -U your_user -d your_database -f api/sql-scripts/2025-09-01\ Crear\ message_templates.sql

# 2. Create messages table
psql -U your_user -d your_database -f api/sql-scripts/2025-09-02\ Crear\ messages.sql

# 3. Create campaigns table
psql -U your_user -d your_database -f api/sql-scripts/2025-09-03\ Crear\ campaigns.sql
```

### Database Schema

#### `message_templates`
- `id` - Template ID
- `nombre` - Template name
- `tipo` - Type: 'whatsapp', 'email', or 'both'
- `categoria` - Category: custom, plan_reminder, payment_reminder, welcome, expiration, promotion
- `asunto` - Email subject (for email messages)
- `mensaje` - Message content with variable placeholders
- `variables` - JSON array of available variables
- `activo` - Active status

#### `messages`
- `id` - Message ID
- `client_id` - Foreign key to clients
- `template_id` - Foreign key to templates (optional)
- `tipo` - Type: 'whatsapp' or 'email'
- `destinatario` - Phone number or email address
- `asunto` - Email subject
- `mensaje` - Message content
- `estado` - Status: pending, sent, delivered, failed, read
- `error_message` - Error details if failed
- `external_id` - External service ID (Twilio, SendGrid)
- `metadata` - JSON with additional info
- `sent_at`, `delivered_at`, `read_at` - Timestamps

#### `campaigns`
- `id` - Campaign ID
- `nombre` - Campaign name
- `descripcion` - Description
- `template_id` - Template to use (optional)
- `tipo` - Type: 'whatsapp', 'email', or 'both'
- `estado` - Status: draft, scheduled, sending, completed, cancelled, failed
- `filtros` - JSON with recipient filter criteria
- `total_recipients`, `sent_count`, `delivered_count`, `failed_count` - Counters
- `scheduled_at`, `started_at`, `completed_at` - Timestamps

#### `campaign_recipients`
- Junction table linking campaigns to clients
- Tracks individual recipient status within campaign

## Backend API

### Endpoints

#### Templates
- `GET /api/communication/templates` - Get all templates
- `GET /api/communication/templates/:id` - Get template by ID
- `GET /api/communication/templates/category/:categoria` - Get templates by category
- `POST /api/communication/templates` - Create new template

#### Messages
- `POST /api/communication/messages/send` - Send individual message
- `GET /api/communication/messages/client/:clientId` - Get client's messages
- `GET /api/communication/messages` - Get all messages (paginated)
- `GET /api/communication/messages/stats` - Get message statistics
- `PUT /api/communication/messages/:id/status` - Update message status

#### Campaigns
- `POST /api/communication/campaigns` - Create campaign
- `GET /api/communication/campaigns` - Get all campaigns (paginated)
- `GET /api/communication/campaigns/:id` - Get campaign by ID
- `GET /api/communication/campaigns/:id/recipients` - Get campaign recipients
- `POST /api/communication/campaigns/:id/send` - Send campaign
- `PUT /api/communication/campaigns/:id/cancel` - Cancel campaign

### Example API Calls

#### Send Individual Message
```typescript
POST /api/communication/messages/send
{
  "client_id": 123,
  "tipo": "whatsapp",
  "template_id": 1,
  "mensaje": "Hola {client_name}, tu pago está pendiente.",
  "variables": {
    "client_name": "Juan Pérez"
  }
}
```

#### Create Campaign
```typescript
POST /api/communication/campaigns
{
  "nombre": "Promoción Septiembre",
  "descripcion": "Promoción mensual para todos los clientes activos",
  "template_id": 4,
  "tipo": "both",
  "client_ids": [1, 2, 3, 4, 5]
}
```

## Frontend Usage

### Individual Messaging (Client Management)

1. Navigate to Client Management
2. Click the paper plane icon (📧) next to a client
3. Select message type (WhatsApp or Email)
4. Choose between Custom or Template mode:
   - **Custom**: Write your own message
   - **Template**: Select pre-defined template and fill variables
5. Preview message and click "Enviar Mensaje"

### Bulk Campaigns (Comunicacion Section)

#### Setup Route (if not already configured)
Add to your routing configuration:

```typescript
{
  path: 'comunicacion',
  component: ComunicacionComponent,
  title: 'Comunicación'
}
```

#### Usage

1. Navigate to Comunicacion section
2. **Messages Tab**: View all sent messages with filters
   - Filter by type (WhatsApp/Email)
   - Filter by status
   - Paginated view
3. **Campaigns Tab**: Manage bulk messaging campaigns
   - View existing campaigns
   - Monitor campaign progress
   - Send or cancel campaigns
4. **Statistics Tab**: View messaging analytics
   - Total messages sent
   - WhatsApp vs Email breakdown
   - Success rate
   - Failed messages count

## Integrating External Services

### WhatsApp (Twilio Example)

The system currently simulates sending. To integrate real WhatsApp:

1. **Install Twilio SDK**:
```bash
npm install twilio
```

2. **Update `communication.service.ts`**:
```typescript
import * as twilio from 'twilio';

private async sendWhatsAppMessage(phone: string, message: string) {
  const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  );
  
  const result = await client.messages.create({
    body: message,
    from: 'whatsapp:+14155238886', // Twilio WhatsApp number
    to: `whatsapp:${phone}`
  });
  
  return result.sid; // Save as external_id
}
```

3. **Environment Variables**:
```bash
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
```

### Email (SendGrid/Nodemailer Example)

1. **Install Nodemailer**:
```bash
npm install nodemailer
```

2. **Update `communication.service.ts`**:
```typescript
import * as nodemailer from 'nodemailer';

private async sendEmail(to: string, subject: string, message: string) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
  
  const result = await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: to,
    subject: subject,
    text: message,
    html: `<p>${message.replace(/\n/g, '<br>')}</p>`
  });
  
  return result.messageId;
}
```

## Default Templates

The system includes 5 default templates:

1. **Bienvenida General** (Welcome)
   - Type: Both
   - Variables: {client_name}

2. **Recordatorio de Pago** (Payment Reminder)
   - Type: WhatsApp
   - Variables: {client_name}, {plan_name}, {amount}, {due_date}

3. **Plan Próximo a Vencer** (Expiration)
   - Type: Both
   - Variables: {client_name}, {plan_name}, {expiration_date}

4. **Promoción Mensual** (Promotion)
   - Type: Both
   - Variables: {client_name}, {promotion_details}

5. **Mensaje Personalizado** (Custom)
   - Type: Both
   - Variables: {custom_message}

## Customization

### Adding New Templates

```sql
INSERT INTO message_templates (nombre, tipo, categoria, asunto, mensaje, variables)
VALUES (
  'Tu Plantilla',
  'both',
  'custom',
  'Asunto del Email',
  'Mensaje con {variable1} y {variable2}',
  '["variable1", "variable2"]'::jsonb
);
```

### Adding Template Variables

Common variables you can use:
- `{client_name}` - Client's full name
- `{plan_name}` - Plan name
- `{amount}` - Payment amount
- `{due_date}` - Due date
- `{expiration_date}` - Expiration date
- `{promotion_details}` - Promotion information
- Custom variables as needed

## Message Status Flow

```
pending → sent → delivered → read
         ↓
       failed
```

- **pending**: Message created but not sent yet
- **sent**: Message sent to provider
- **delivered**: Confirmed delivery (if provider supports)
- **read**: Message read by recipient (if provider supports)
- **failed**: Sending failed (check error_message)

## Campaign Workflow

1. **Create Campaign**
   - Define name, description, and type
   - Select template or write custom message
   - Choose recipients (manual list or filters)

2. **Review Campaign**
   - Check recipient count
   - Preview message content

3. **Send Campaign**
   - Campaign status changes to "sending"
   - Messages sent to each recipient
   - Individual message records created

4. **Monitor Progress**
   - View sent/delivered/failed counts
   - Check individual recipient status

5. **Campaign Completion**
   - Status changes to "completed"
   - Final statistics available

## Security Considerations

1. **Environment Variables**: Store API keys securely
2. **Rate Limiting**: Implement rate limiting for bulk sends
3. **Validation**: Validate phone numbers and emails before sending
4. **Permissions**: Restrict bulk messaging to authorized users only
5. **Opt-out**: Implement opt-out mechanism for clients

## Troubleshooting

### Messages Not Sending

1. Check database connection
2. Verify client has valid phone/email
3. Check error_message in messages table
4. Verify external service credentials

### Template Variables Not Replacing

1. Ensure variables are in format `{variable_name}`
2. Check that variables are passed in request
3. Verify template has correct variable list

### Campaign Stuck in "Sending"

1. Check for errors in individual messages
2. Review server logs for exceptions
3. May need to manually update campaign status

## Next Steps

1. **Implement Real Providers**: Replace simulation with Twilio/SendGrid
2. **Webhooks**: Add webhook endpoints for delivery status updates
3. **Scheduling**: Add cron job for scheduled campaigns
4. **Rich Media**: Support for images and attachments
5. **Analytics**: Enhanced reporting and insights
6. **Templates UI**: Admin interface for managing templates
7. **Opt-out Management**: Allow clients to unsubscribe

## Support

For issues or questions, refer to:
- Backend code: `api/src/services/communication.service.ts`
- Frontend code: `profit-web/src/app/services/communication.service.ts`
- Database schema: `api/sql-scripts/2025-09-*.sql`
