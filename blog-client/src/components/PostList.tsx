import { useQuery } from "urql";
import { GET_POSTS_QUERY } from "../graphql/queries";
import type { Post } from "../types";
import { formatDate } from "../utils/formatDate";
import { useState } from "react";

interface PostListProps {
  onSelectPost: (postId: number) => void;
  onRefresh: number;
}

export const PostList = ({ onSelectPost, onRefresh }: PostListProps) => {
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [result, reexecuteQuery] = useQuery({
    query: GET_POSTS_QUERY,
    variables: { page, pageSize },
  });

  const { data, fetching, error } = result;

  if (fetching) return <div className="loading">Loading posts...</div>;
  if (error) return <div className="error">Error loading posts</div>;

  const posts: Post[] = data?.posts || [];
  const hasMore = posts.length === pageSize;
  const hasPosts = posts.length > 0;

  return (
    <div className="post-list">
      <div className="post-list-header">
        <h2>All Posts</h2>
        <button
          onClick={() => reexecuteQuery({ requestPolicy: "network-only" })}
        >
          Refresh
        </button>
      </div>

      {posts.length === 0 ? (
        page === 1 ? (
          <p>No posts yet. Create one!</p>
        ) : (
          <div className="pagination">
            <button onClick={() => setPage(1)}>← Back to Page 1</button>
          </div>
        )
      ) : (
        <>
          {posts.map((post) => (
            <div
              key={post.id}
              className="post-card"
              onClick={() => {
                console.log("Clicked post ID:", post.id);
                onSelectPost(post.id);
              }}
            >
              <h3>{post.title}</h3>
              <p className="post-meta">
                by {post.user.username} • {formatDate(post.createdAt)} •
                {post.comments?.length || 0} comments
              </p>
              <p className="post-preview">
                {post.content.substring(0, 150)}...
              </p>
            </div>
          ))}

          <div className="pagination">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              ← Previous
            </button>
            <span>Page {page}</span>
            <button onClick={() => setPage((p) => p + 1)} disabled={!hasMore}>
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
};
