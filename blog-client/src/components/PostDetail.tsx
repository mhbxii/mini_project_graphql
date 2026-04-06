import { useQuery, useMutation, useSubscription } from 'urql';
import { GET_POST_QUERY, ADD_COMMENT_MUTATION, DELETE_POST_MUTATION, COMMENT_ADDED_SUBSCRIPTION } from '../graphql/queries';
import type { Post, Comment } from '../types';
import { formatDate } from '../utils/formatDate';
import { useState, useEffect } from 'react';

interface PostDetailProps {
  postId: number;
  currentUserId: number;
  onClose: () => void;
  onPostDeleted: () => void;
}

export const PostDetail = ({ postId, currentUserId, onClose, onPostDeleted }: PostDetailProps) => {
  const [commentContent, setCommentContent] = useState('');
  const [localComments, setLocalComments] = useState<Comment[]>([]);

  const [result] = useQuery({
    query: GET_POST_QUERY,
    variables: { id: postId },
  });

  const [, addComment] = useMutation(ADD_COMMENT_MUTATION);
  const [, deletePost] = useMutation(DELETE_POST_MUTATION);

  // Subscription for real-time comments
  const [subResult] = useSubscription({
    query: COMMENT_ADDED_SUBSCRIPTION,
    variables: { postId },
  });

  const { data, fetching, error } = result;
  const post: Post | null = data?.post;

  // Initialize local comments when post loads
  useEffect(() => {
    if (post?.comments) {
      setLocalComments(post.comments);
    }
  }, [post]);

  // Update local comments when subscription receives new comment
  useEffect(() => {
    if (subResult.data?.commentAdded) {
      const newComment = subResult.data.commentAdded;
      setLocalComments((prev) => {
        // Avoid duplicates
        if (prev.some(c => c.id === newComment.id)) return prev;
        return [...prev, newComment];
      });
    }
  }, [subResult.data]);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentContent.trim()) return;

    await addComment({
      content: commentContent,
      postId,
      userId: currentUserId,
    });

    setCommentContent('');
  };

  const handleDeletePost = async () => {
    if (!confirm('Delete this post?')) return;
    const result = await deletePost({ id: postId });
    if (result.data?.deletePost) {
      onPostDeleted();
      onClose();
    }
  };

  if (fetching) return <div className="loading">Loading post...</div>;
  if (error || !post) return <div className="error">Post not found</div>;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{post.title}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="post-detail-body">
          <p className="post-meta">
            by {post.user.username} • {formatDate(post.createdAt)}
          </p>
          <p className="post-content">{post.content}</p>

          {post.user.id === currentUserId && (
            <button className="delete-btn" onClick={handleDeletePost}>
              Delete Post
            </button>
          )}
        </div>

        <div className="comments-section">
          <h3>Comments ({localComments.length})</h3>

          <form onSubmit={handleAddComment} className="comment-form">
            <textarea
              placeholder="Add a comment..."
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              required
            />
            <button type="submit">Post Comment</button>
          </form>

          <div className="comments-list">
            {localComments.length === 0 ? (
              <p className="no-comments">No comments yet</p>
            ) : (
              localComments.map((comment) => (
                <div key={comment.id} className="comment">
                  <p className="comment-author">
                    {comment.user.username} • {formatDate(comment.createdAt)}
                  </p>
                  <p className="comment-content">{comment.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};