-- Create campaigns table for bulk messaging
CREATE TABLE IF NOT EXISTS campaigns (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    template_id INTEGER REFERENCES message_templates(id) ON DELETE SET NULL,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('whatsapp', 'email', 'both')),
    estado VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (estado IN ('draft', 'scheduled', 'sending', 'completed', 'cancelled', 'failed')),
    filtros JSONB, -- Criterios de selección de clientes
    total_recipients INTEGER DEFAULT 0,
    sent_count INTEGER DEFAULT 0,
    delivered_count INTEGER DEFAULT 0,
    failed_count INTEGER DEFAULT 0,
    scheduled_at TIMESTAMP,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    created_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create campaign_recipients junction table
CREATE TABLE IF NOT EXISTS campaign_recipients (
    id SERIAL PRIMARY KEY,
    campaign_id INTEGER NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
    client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    message_id INTEGER REFERENCES messages(id) ON DELETE SET NULL,
    estado VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (estado IN ('pending', 'sent', 'delivered', 'failed')),
    error_message TEXT,
    sent_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(campaign_id, client_id)
);

-- Create indexes
CREATE INDEX idx_campaigns_estado ON campaigns(estado);
CREATE INDEX idx_campaigns_scheduled_at ON campaigns(scheduled_at);
CREATE INDEX idx_campaign_recipients_campaign_id ON campaign_recipients(campaign_id);
CREATE INDEX idx_campaign_recipients_client_id ON campaign_recipients(client_id);
CREATE INDEX idx_campaign_recipients_estado ON campaign_recipients(estado);

-- Create updated_at trigger for campaigns
CREATE OR REPLACE FUNCTION update_campaigns_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_campaigns_updated_at
BEFORE UPDATE ON campaigns
FOR EACH ROW
EXECUTE FUNCTION update_campaigns_updated_at();

COMMENT ON TABLE campaigns IS 'Campañas de mensajería masiva a múltiples clientes';
COMMENT ON COLUMN campaigns.filtros IS 'Criterios en JSON para seleccionar destinatarios (ej: plan_id, estado, categoría)';
COMMENT ON TABLE campaign_recipients IS 'Destinatarios de cada campaña con su estado de envío';
