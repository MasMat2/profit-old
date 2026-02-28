using System.Net.Sockets;
using BiometricoApi.Interfaces;

namespace BiometricoApi.Services
{
    public class TorniqueteService : ITorniqueteService
    {
        private readonly ILogger<TorniqueteService> _logger;
        private readonly string _ipAddress;
        private readonly int _port;
        private readonly string _command;

        public TorniqueteService(ILogger<TorniqueteService> logger, IConfiguration configuration)
        {
            _logger = logger;
            _ipAddress = configuration["Torniquete:IpAddress"] ?? "192.168.1.50";
            _port = configuration.GetValue<int>("Torniquete:Port", 4001);
            _command = configuration["Torniquete:Command"] ?? "OPEN";
        }

        public async Task<bool> AbrirTorniqueteAsync()
        {
            try
            {
                _logger.LogInformation("Intentando abrir torniquete en {IpAddress}:{Port}", _ipAddress, _port);

                using var client = new TcpClient();
                
                // Conectar al servidor del torniquete
                await client.ConnectAsync(_ipAddress, _port);
                
                if (!client.Connected)
                {
                    _logger.LogError("No se pudo conectar al torniquete en {IpAddress}:{Port}", _ipAddress, _port);
                    return false;
                }

                // Enviar comando de apertura
                var stream = client.GetStream();
                var data = System.Text.Encoding.ASCII.GetBytes(_command);
                await stream.WriteAsync(data, 0, data.Length);

                _logger.LogInformation("Comando '{Command}' enviado exitosamente al torniquete", _command);
                return true;
            }
            catch (SocketException ex)
            {
                _logger.LogError(ex, "Error de socket al intentar comunicarse con el torniquete");
                return false;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error inesperado al intentar abrir el torniquete");
                return false;
            }
        }

        public async Task<bool> ProbarConexionAsync()
        {
            try
            {
                _logger.LogInformation("Probando conexión con torniquete en {IpAddress}:{Port}", _ipAddress, _port);

                using var client = new TcpClient();
                
                // Timeout de 5 segundos para la prueba
                var connectTask = client.ConnectAsync(_ipAddress, _port);
                var timeoutTask = Task.Delay(5000);

                var completedTask = await Task.WhenAny(connectTask, timeoutTask);
                
                if (completedTask == timeoutTask)
                {
                    _logger.LogWarning("Timeout al intentar conectar con el torniquete");
                    return false;
                }

                if (!client.Connected)
                {
                    _logger.LogError("No se pudo conectar al torniquete durante la prueba");
                    return false;
                }

                _logger.LogInformation("Conexión exitosa con el torniquete");
                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error durante la prueba de conexión con el torniquete");
                return false;
            }
        }
    }
}
