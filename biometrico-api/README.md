# Biometrico API

Microservicio ASP.NET Core Web API para la gestión de acceso biométrico y control de torniquetes.

## Descripción

Este microservicio forma parte del ecosistema Profit y se encarga de:

- Integrarse con lectores de huella digital (Windows)
- Controlar torniquetes físicos vía TCP
- Comunicarse con el backend principal NestJS
- Registrar eventos de acceso biométrico

## Arquitectura

```
Angular → NestJS → BiometricoAPI → Torniquete Físico
```

## Endpoints

### Control de Torniquete

- `POST /api/torniquete/abrir` - Abre el torniquete físicamente
- `GET /api/torniquete/probar-conexion` - Prueba la conexión con el torniquete

### Registro Biométrico

- `POST /api/torniquete/registrar-acceso-biometrico` - Registra un acceso biométrico

## Configuración

### appsettings.json

```json
{
  "Torniquete": {
    "IpAddress": "192.168.1.50",
    "Port": 4001,
    "Command": "OPEN"
  },
  "BackendNestJS": {
    "BaseUrl": "http://localhost:3000"
  }
}
```

### Variables de Entorno

- `Torniquete__IpAddress` - IP del dispositivo torniquete
- `Torniquete__Port` - Puerto de comunicación TCP
- `Torniquete__Command` - Comando para abrir el torniquete
- `BackendNestJS__BaseUrl` - URL del backend NestJS

## Requisitos

- .NET 8.0
- Conexión de red al dispositivo torniquete
- Acceso al backend NestJS

## Ejecución

### Desarrollo

```bash
dotnet run
```

### Producción

```bash
dotnet publish -c Release
dotnet BiometricoApi.dll
```

## Servicios

### ITorniqueteService / TorniqueteService

Gestiona la comunicación con el torniquete mediante TCP:

- `AbrirTorniqueteAsync()` - Envía comando de apertura
- `ProbarConexionAsync()` - Verifica conectividad

### NestJSCommunicationService

Maneja la comunicación con el backend principal:

- `RegistrarAccesoAsync()` - Registra eventos de acceso
- `NotificarEventoAsync()` - Envía notificaciones de eventos

## Ejemplos de Uso

### Abrir Torniquete

```bash
curl -X POST http://localhost:5000/api/torniquete/abrir \
  -H "Content-Type: application/json" \
  -d '{"userId": "user123"}'
```

### Probar Conexión

```bash
curl http://localhost:5000/api/torniquete/probar-conexion
```

### Registrar Acceso Biométrico

```bash
curl -X POST http://localhost:5000/api/torniquete/registrar-acceso-biometrico \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user123",
    "tipoAcceso": "ENTRADA",
    "detalles": "Huella digital verificada"
  }'
```

## Logs

La aplicación registra eventos detallados incluyendo:

- Solicitudes de apertura de torniquete
- Conexiones TCP exitosas/fallidas
- Comunicación con backend NestJS
- Errores y excepciones

## Seguridad

- CORS configurado para orígenes específicos
- Validación de entradas
- Manejo seguro de excepciones
- Logs estructurados sin información sensible

## Integración con SDK

Para integrar con el SDK del lector de huella:

1. Agregar referencia al SDK del fabricante
2. Implementar interfaz `IBiometricReaderService`
3. Inyectar en el controlador correspondiente
4. Manejar eventos de verificación biométrica

## Monitoreo

- Health checks disponibles en `/health`
- Métricas de conexión con torniquete
- Estado de comunicación con backend NestJS
