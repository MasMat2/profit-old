using System.Text.Json;

namespace BiometricoApi.Services
{
    public class NestJSCommunicationService
    {
        private readonly IHttpClientFactory _httpClientFactory;
        private readonly ILogger<NestJSCommunicationService> _logger;
        private readonly IConfiguration _configuration;

        public NestJSCommunicationService(
            IHttpClientFactory httpClientFactory,
            ILogger<NestJSCommunicationService> logger,
            IConfiguration configuration)
        {
            _httpClientFactory = httpClientFactory;
            _logger = logger;
            _configuration = configuration;
        }

        public async Task<bool> RegistrarAccesoAsync(string userId, string tipoAcceso, string? detalles = null)
        {
            try
            {
                var client = _httpClientFactory.CreateClient("NestJS");
                
                var accesoData = new
                {
                    userId = userId,
                    tipoAcceso = tipoAcceso,
                    detalles = detalles,
                    timestamp = DateTime.UtcNow,
                    origen = "BiometricoApi"
                };

                var json = JsonSerializer.Serialize(accesoData);
                var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");

                _logger.LogInformation("Registrando acceso en backend NestJS para usuario {UserId}", userId);

                var response = await client.PostAsync("/api/acceso/registrar", content);

                if (response.IsSuccessStatusCode)
                {
                    _logger.LogInformation("Acceso registrado exitosamente en backend NestJS");
                    return true;
                }
                else
                {
                    _logger.LogWarning("Error al registrar acceso en backend NestJS. Status: {StatusCode}", response.StatusCode);
                    return false;
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al comunicarse con backend NestJS para registrar acceso");
                return false;
            }
        }

        public async Task<bool> NotificarEventoAsync(string tipoEvento, object datos)
        {
            try
            {
                var client = _httpClientFactory.CreateClient("NestJS");
                
                var eventData = new
                {
                    tipoEvento = tipoEvento,
                    datos = datos,
                    timestamp = DateTime.UtcNow,
                    origen = "BiometricoApi"
                };

                var json = JsonSerializer.Serialize(eventData);
                var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");

                _logger.LogInformation("Notificando evento {TipoEvento} a backend NestJS", tipoEvento);

                var response = await client.PostAsync("/api/eventos/notificar", content);

                if (response.IsSuccessStatusCode)
                {
                    _logger.LogInformation("Evento notificado exitosamente a backend NestJS");
                    return true;
                }
                else
                {
                    _logger.LogWarning("Error al notificar evento a backend NestJS. Status: {StatusCode}", response.StatusCode);
                    return false;
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al comunicarse con backend NestJS para notificar evento");
                return false;
            }
        }
    }
}
