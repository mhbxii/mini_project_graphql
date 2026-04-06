using Application.Interfaces;
using Domain.Entities;
using Infrastructure.Repositories;

namespace Application.Services;

public class PostService : IPostService
{
    private readonly IPostRepository _postRepository;
    private readonly IUserRepository _userRepository;
    private const int MaxPageSize = 20;

    public PostService(IPostRepository postRepository, IUserRepository userRepository)
    {
        _postRepository = postRepository;
        _userRepository = userRepository;
    }

    public async Task<Post?> GetPostByIdAsync(int id)
    {
        return await _postRepository.GetByIdAsync(id);
    }

    public async Task<List<Post>> GetPostsAsync(int page, int pageSize, int? userId = null)
    {
        // Validate pagination
        if (page < 1) page = 1;
        if (pageSize < 1 || pageSize > MaxPageSize) pageSize = MaxPageSize;

        return await _postRepository.GetPagedAsync(page, pageSize, userId);
    }

    public async Task<Post> AddPostAsync(string title, string content, int userId)
    {
        // Validate input
        if (string.IsNullOrWhiteSpace(title))
            throw new ArgumentException("Title is required", nameof(title));

        if (string.IsNullOrWhiteSpace(content))
            throw new ArgumentException("Content is required", nameof(content));

        // Verify user exists
        var user = await _userRepository.GetByIdAsync(userId);
        if (user == null)
            throw new ArgumentException($"User with ID {userId} not found", nameof(userId));

        // Create post with timestamp (BUSINESS LOGIC)
        var post = new Post
        {
            Title = title.Trim(),
            Content = content.Trim(),
            UserId = userId,
            CreatedAt = DateTime.UtcNow
        };

        return await _postRepository.AddAsync(post);
    }

    public async Task<bool> DeletePostAsync(int id)
    {
        return await _postRepository.DeleteAsync(id);
    }
}