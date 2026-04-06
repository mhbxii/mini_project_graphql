using Domain.Entities;

namespace Application.Interfaces;

public interface IPostService
{
    Task<Post?> GetPostByIdAsync(int id);
    Task<List<Post>> GetPostsAsync(int page, int pageSize, int? userId = null);
    Task<Post> AddPostAsync(string title, string content, int userId);
    Task<bool> DeletePostAsync(int id);
}