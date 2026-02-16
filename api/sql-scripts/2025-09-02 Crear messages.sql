-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    client_id INTEGER NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    template_id INTEGER REFERENCES message_templates(id) ON DELETE SET NULL,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('whatsapp', 'email')),
    destinatario VARCHAR(200) NOT NULL, -- Número de teléfono o email
    asunto VARCHAR(200), -- Solo para emails
    mensaje TEXT NOT NULL,
    estado VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (estado IN ('pending', 'sent', 'delivered', 'failed', 'read')),
    error_message TEXT,
    external_id VARCHAR(100), -- ID del proveedor externo (Twilio, SendGrid, etc)
    metadata JSONB, -- Información adicional como variables usadas, campaña, etc
    sent_at TIMESTAMP,
    delivered_at TIMESTAMP,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_messages_client_id ON messages(client_id);
CREATE INDEX idx_messages_tipo ON messages(tipo);
CREATE INDEX idx_messages_estado ON messages(estado);
CREATE INDEX idx_messages_sent_at ON messages(sent_at);
CREATE INDEX idx_messages_template_id ON messages(template_id);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_messages_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_messages_updated_at
BEFORE UPDATE ON messages
FOR EACH ROW
EXECUTE FUNCTION update_messages_updated_at();

COMMENT ON TABLE messages IS 'Registro de mensajes enviados a clientes vía WhatsApp o Email';
COMMENT ON COLUMN messages.metadata IS 'Información adicional en formato JSON (variables, campaña, etc)';
COMMENT ON COLUMN messages.external_id IS 'ID del mensaje en el servicio externo (Twilio, SendGrid)';
