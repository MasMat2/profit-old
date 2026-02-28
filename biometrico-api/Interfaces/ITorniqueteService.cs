namespace BiometricoApi.Interfaces
{
    public interface ITorniqueteService
    {
        Task<bool> AbrirTorniqueteAsync();
        Task<bool> ProbarConexionAsync();
    }
}
