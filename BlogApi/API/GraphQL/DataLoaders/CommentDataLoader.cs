using Domain.Entities;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace API.GraphQL.DataLoaders;

public class CommentDataLoader : GroupedDataLoader<int, Comment>
{
    private readonly IDbContextFactory<BlogDbContext> _dbContextFactory;

    public CommentDataLoader(
        IDbContextFactory<BlogDbContext> dbContextFactory,
        IBatchScheduler batchScheduler,
        DataLoaderOptions? options = null)
        : base(batchScheduler, options)
    {
        _dbContextFactory = dbContextFactory;
    }

    protected override async Task<ILookup<int, Comment>> LoadGroupedBatchAsync(
        IReadOnlyList<int> keys,
        CancellationToken cancellationToken)
    {
        await using var context = await _dbContextFactory.CreateDbContextAsync(cancellationToken);
        
        var comments = await context.Comments
            .Include(c => c.User)
            .Where(c => keys.Contains(c.PostId))
            .ToListAsync(cancellationToken);

        return comments.ToLookup(c => c.PostId);
    }
}