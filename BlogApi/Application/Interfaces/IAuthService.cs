namespace Application.Interfaces;

public interface IAuthService
{
    Task<(bool Success, string? Token, int UserId)> LoginAsync(string username, string password);
}