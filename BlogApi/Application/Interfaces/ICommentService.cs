using Domain.Entities;

namespace Application.Interfaces;

public interface ICommentService
{
    Task<List<Comment>> GetCommentsByPostIdAsync(int postId);
    Task<Comment> AddCommentAsync(string content, int postId, int userId);
}