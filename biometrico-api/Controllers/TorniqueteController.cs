using Microsoft.AspNetCore.Mvc;
using System.IO.Ports;

namespace BiometricoApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TorniqueteController : ControllerBase
    {
        private readonly ILogger<TorniqueteController> _logger;

        public TorniqueteController(ILogger<TorniqueteController> logger)
        {
            _logger = logger;
        }

        [HttpPost("abrir")]
        public IActionResult AbrirTorniquete()
        {
            try
            {
                _logger.LogInformation("Abriendo torniquete via puerto COM3");

                using var serialPort = new SerialPort("COM3", 9600);
                serialPort.Open();
                serialPort.WriteLine("R01");
                serialPort.Close();

                _logger.LogInformation("Comando R01 enviado exitosamente por COM3");

                return Ok(new { 
                    success = true, 
                    message = "Torniquete abierto exitosamente",
                    timestamp = DateTime.UtcNow
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error al abrir torniquete por COM3");
                return StatusCode(500, new { 
                    success = false, 
                    message = "Error al abrir torniquete",
                    timestamp = DateTime.UtcNow
                });
            }
        }
    }
}
