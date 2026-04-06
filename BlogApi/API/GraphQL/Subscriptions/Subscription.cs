using Domain.Entities;
using HotChocolate.Authorization;
using HotChocolate.Execution;
using HotChocolate.Subscriptions;

namespace API.GraphQL.Subscriptions;

[Authorize]
public class Subscription
{
    [Subscribe(With = nameof(SubscribeToCommentAdded))]
    public Comment CommentAdded(
        [EventMessage] Comment comment,
        int postId)
    {
        return comment;
    }

    public ValueTask<ISourceStream<Comment>> SubscribeToCommentAdded(
        int postId,
        [Service] ITopicEventReceiver eventReceiver)
    {
        return eventReceiver.SubscribeAsync<Comment>($"CommentAdded_{postId}");
    }
}