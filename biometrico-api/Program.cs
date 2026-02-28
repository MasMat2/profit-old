using BiometricoApi.Interfaces;
using BiometricoApi.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddControllers();
builder.Services.AddAuthorization();

// Configurar CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowSpecificOrigins", policy =>
    {
        policy.WithOrigins("http://localhost:4200", "http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// Registrar servicios
builder.Services.AddScoped<ITorniqueteService, TorniqueteService>();
builder.Services.AddScoped<NestJSCommunicationService>();

// Configurar HttpClient para comunicarse con backend NestJS
builder.Services.AddHttpClient("NestJS", client =>
{
    client.BaseAddress = new Uri(builder.Configuration["BackendNestJS:BaseUrl"] ?? "http://localhost:3000");
    client.DefaultRequestHeaders.Add("User-Agent", "BiometricoApi/1.0");
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Usar CORS
app.UseCors("AllowSpecificOrigins");

app.UseAuthorization();

// Registrar controladores
app.MapControllers();

app.Run();
