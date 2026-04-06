using Application.Interfaces;
using Domain.Entities;
using HotChocolate.Authorization;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace API.GraphQL.Queries;


public class Query
{
    public async Task<List<Post>> GetPosts(
    [Service] IPostService postService,
    int page = 1,
    int pageSize = 10,
    int? userId = null)
    {
        return await postService.GetPostsAsync(page, pageSize, userId);
    }

    [UsePaging]
    [UseProjection]
    [UseFiltering]
    [UseSorting]
    public IQueryable<Post> GetAllPosts([Service] BlogDbContext context)
    {
        return context.Posts.Include(p => p.User);
    }

    public async Task<Post?> GetPost(
        [Service] IPostService postService,
        int id)
    {
        return await postService.GetPostByIdAsync(id);
    }

    public async Task<List<Comment>> GetComments(
        [Service] ICommentService commentService,
        int postId)
    {
        return await commentService.GetCommentsByPostIdAsync(postId);
    }
}