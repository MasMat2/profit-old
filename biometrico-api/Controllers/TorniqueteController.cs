using Microsoft.AspNetCore.Mvc;
using BiometricoApi.Interfaces;
using BiometricoApi.Services;

namespace BiometricoApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TorniqueteController : ControllerBase
    {
        private readonly ITorniqueteService _torniqueteService;
        private readonly NestJSCommunicationService _nestJSService;
        private readonly ILogger<TorniqueteController> _logger;

        public TorniqueteController(
            ITorniqueteService torniqueteService,
            NestJSCommunicationService nestJSService,
            ILogger<TorniqueteController> logger)
        {
            _torniqueteService = torniqueteService;
            _nestJSService = nestJSService;
            _logger = logger;
        }

        [HttpPost("abrir")]
        public async Task<IActionResult> AbrirTorniquete([FromBody] AbrirTorniqueteRequest? request = null)
        {
            try
            {
                var userId = request?.UserId ?? "anonymous";
                _logger.LogInformation("Solicitud recibida para abrir torniquete por usuario {UserId}", userId);

                // Abrir torniquete físico
                var resultado = await _torniqueteService.AbrirTorniqueteAsync();

                if (resultado)
                {
                    _logger.LogInformation("Torniquete abierto exitosamente");

                    // Registrar evento en backend NestJS
                    _ = Task.Run(async () =>
                    {
                        await _nestJSService.RegistrarAccesoAsync(userId, "ENTRADA", "Torniquete abierto vía API");
                        await _nestJSService.NotificarEventoAsync("TORNIQUETE_ABIERTO", new { userId, timestamp = DateTime.UtcNow });
                    });

                    return Ok(new { 
                        success = true, 
                        message = "Torniquete abierto exitosamente",
                        timestamp = DateTime.UtcNow
                    });
                }
                else
                {
                    _logger.LogWarning("No se pudo abrir el torniquete");

                    // Registrar error en backend NestJS
                    _ = Task.Run(async () =>
                    {
                        await _nestJSService.NotificarEventoAsync("TORNIQUETE_ERROR", new { 
                            userId, 
                            error = "No se pudo abrir el torniquete",
                            timestamp = DateTime.UtcNow 
                        });
                    });

                    return StatusCode(500, new { 
                        success = false, 
                        message = "No se pudo abrir el torniquete",
                        timestamp = DateTime.UtcNow
                    });
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error en el endpoint de abrir torniquete");
                return StatusCode(500, new { 
                    success = false, 
                    message = "Error interno del servidor",
                    timestamp = DateTime.UtcNow
                });
            }
        }

        [HttpGet("probar-conexion")]
        public async Task<IActionResult> ProbarConexion()
        {
            try
            {
                _logger.LogInformation("Solicitud recibida para probar conexión con torniquete");

                var resultado = await _torniqueteService.ProbarConexionAsync();

                return Ok(new { 
                    success = resultado, 
                    message = resultado ? "Conexión exitosa" : "No se pudo establecer conexión",
                    timestamp = DateTime.UtcNow
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error en el endpoint de prueba de conexión");
                return StatusCode(500, new { 
                    success = false, 
                    message = "Error interno del servidor",
                    timestamp = DateTime.UtcNow
                });
            }
        }

        [HttpPost("registrar-acceso-biometrico")]
        public async Task<IActionResult> RegistrarAccesoBiometrico([FromBody] BiometricoAccessRequest request)
        {
            try
            {
                _logger.LogInformation("Registro de acceso biométrico para usuario {UserId}", request.UserId);

                // Registrar acceso en backend NestJS
                var registrado = await _nestJSService.RegistrarAccesoAsync(
                    request.UserId, 
                    request.TipoAcceso ?? "BIOMETRICO", 
                    request.Detalles);

                if (registrado)
                {
                    return Ok(new { 
                        success = true, 
                        message = "Acceso biométrico registrado exitosamente",
                        timestamp = DateTime.UtcNow
                    });
                }
                else
                {
                    return BadRequest(new { 
                        success = false, 
                        message = "No se pudo registrar el acceso biométrico",
                        timestamp = DateTime.UtcNow
                    });
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al registrar acceso biométrico");
                return StatusCode(500, new { 
                    success = false, 
                    message = "Error interno del servidor",
                    timestamp = DateTime.UtcNow
                });
            }
        }
    }

    public class AbrirTorniqueteRequest
    {
        public string UserId { get; set; } = string.Empty;
    }

    public class BiometricoAccessRequest
    {
        public string UserId { get; set; } = string.Empty;
        public string? TipoAcceso { get; set; }
        public string? Detalles { get; set; }
    }
}
