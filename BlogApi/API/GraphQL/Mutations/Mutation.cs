using API.GraphQL.Types;
using Application.Interfaces;
using Domain.Entities;
using HotChocolate.Authorization;
using HotChocolate.Subscriptions;
using Infrastructure.Repositories;

namespace API.GraphQL.Mutations;

public class Mutation
{
    // Login is PUBLIC (no [Authorize])
    public async Task<LoginResponse> Login(
        [Service] IAuthService authService,
        [Service] IUserRepository userRepository,
        string username,
        string password)
    {
        var (success, token, userId) = await authService.LoginAsync(username, password);

        if (!success)
        {
            return new LoginResponse
            {
                Success = false,
                Error = "Invalid username or password"
            };
        }

        var user = await userRepository.GetByIdAsync(userId);

        return new LoginResponse
        {
            Success = true,
            Token = token,
            UserId = userId,
            Username = user?.Username
        };
    }

    [Authorize]
    public async Task<Post> AddPost(
        [Service] IPostService postService,
        string title,
        string content,
        int userId)
    {
        return await postService.AddPostAsync(title, content, userId);
    }

    [Authorize]
    public async Task<Comment> AddComment(
        [Service] ICommentService commentService,
        [Service] ITopicEventSender eventSender,
        string content,
        int postId,
        int userId)
    {
        var comment = await commentService.AddCommentAsync(content, postId, userId);

        // Trigger subscription
        await eventSender.SendAsync($"CommentAdded_{postId}", comment);

        return comment;
    }

    [Authorize]
    public async Task<bool> DeletePost(
        [Service] IPostService postService,
        int id)
    {
        return await postService.DeletePostAsync(id);
    }
}