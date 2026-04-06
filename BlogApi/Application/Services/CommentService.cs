using Application.Interfaces;
using Domain.Entities;
using Infrastructure.Repositories;

namespace Application.Services;

public class CommentService : ICommentService
{
    private readonly ICommentRepository _commentRepository;
    private readonly IPostRepository _postRepository;
    private readonly IUserRepository _userRepository;

    public CommentService(
        ICommentRepository commentRepository,
        IPostRepository postRepository,
        IUserRepository userRepository)
    {
        _commentRepository = commentRepository;
        _postRepository = postRepository;
        _userRepository = userRepository;
    }

    public async Task<List<Comment>> GetCommentsByPostIdAsync(int postId)
    {
        return await _commentRepository.GetByPostIdAsync(postId);
    }

    public async Task<Comment> AddCommentAsync(string content, int postId, int userId)
    {
        // Validate input
        if (string.IsNullOrWhiteSpace(content))
            throw new ArgumentException("Content is required", nameof(content));

        // Verify post exists
        var post = await _postRepository.GetByIdAsync(postId);
        if (post == null)
            throw new ArgumentException($"Post with ID {postId} not found", nameof(postId));

        // Verify user exists
        var user = await _userRepository.GetByIdAsync(userId);
        if (user == null)
            throw new ArgumentException($"User with ID {userId} not found", nameof(userId));

        // Create comment with timestamp (BUSINESS LOGIC)
        var comment = new Comment
        {
            Content = content.Trim(),
            PostId = postId,
            UserId = userId,
            CreatedAt = DateTime.UtcNow
        };

        return await _commentRepository.AddAsync(comment);
    }
}