using Domain.Entities;

namespace Infrastructure.Repositories;

public interface ICommentRepository
{
    Task<List<Comment>> GetByPostIdAsync(int postId);
    Task<Comment> AddAsync(Comment comment);
}