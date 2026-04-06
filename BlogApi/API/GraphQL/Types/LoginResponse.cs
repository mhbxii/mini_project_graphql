namespace API.GraphQL.Types;

public class LoginResponse
{
    public bool Success { get; set; }
    public string? Token { get; set; }
    public int UserId { get; set; }
    public string? Username { get; set; }
    public string? Error { get; set; }
}