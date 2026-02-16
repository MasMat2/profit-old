-- Create message_templates table
CREATE TABLE IF NOT EXISTS message_templates (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('whatsapp', 'email', 'both')),
    categoria VARCHAR(50) NOT NULL CHECK (categoria IN ('custom', 'plan_reminder', 'payment_reminder', 'welcome', 'expiration', 'promotion')),
    asunto VARCHAR(200), -- Solo para emails
    mensaje TEXT NOT NULL,
    variables JSONB, -- Variables disponibles en el template ej: {client_name}, {plan_name}, {amount}
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index on categoria and tipo
CREATE INDEX idx_templates_categoria ON message_templates(categoria);
CREATE INDEX idx_templates_tipo ON message_templates(tipo);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_message_templates_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_message_templates_updated_at
BEFORE UPDATE ON message_templates
FOR EACH ROW
EXECUTE FUNCTION update_message_templates_updated_at();

-- Insert default templates
INSERT INTO message_templates (nombre, tipo, categoria, asunto, mensaje, variables) VALUES
('Bienvenida General', 'both', 'welcome', 'Bienvenido a nuestro gimnasio', 
 'Hola {client_name}, ¡Bienvenido! Gracias por unirte a nuestro gimnasio. Estamos aquí para ayudarte a alcanzar tus metas.', 
 '["client_name"]'::jsonb),

('Recordatorio de Pago', 'whatsapp', 'payment_reminder', NULL,
 'Hola {client_name}, te recordamos que tu pago del plan {plan_name} por ${amount} está próximo. ¡Gracias!',
 '["client_name", "plan_name", "amount", "due_date"]'::jsonb),

('Plan Próximo a Vencer', 'both', 'expiration', 'Tu membresía está por vencer',
 'Hola {client_name}, tu plan {plan_name} vence el {expiration_date}. ¡Renueva pronto para seguir disfrutando de nuestros servicios!',
 '["client_name", "plan_name", "expiration_date"]'::jsonb),

('Promoción Mensual', 'both', 'promotion', 'Promoción especial para ti',
 'Hola {client_name}, tenemos una promoción especial este mes. {promotion_details}. ¡No te lo pierdas!',
 '["client_name", "promotion_details"]'::jsonb),

('Mensaje Personalizado', 'both', 'custom', 'Mensaje personalizado', 
 '{custom_message}',
 '["custom_message"]'::jsonb);

COMMENT ON TABLE message_templates IS 'Plantillas de mensajes para WhatsApp y Email';
COMMENT ON COLUMN message_templates.variables IS 'Variables disponibles en formato JSON para reemplazar en el mensaje';
