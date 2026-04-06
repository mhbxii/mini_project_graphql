using Domain.Entities;

namespace Infrastructure.Repositories;

public interface IPostRepository
{
    Task<Post?> GetByIdAsync(int id);
    Task<List<Post>> GetPagedAsync(int page, int pageSize, int? userId = null);
    Task<Post> AddAsync(Post post);
    Task<bool> DeleteAsync(int id);
}