import { useState } from 'react';
import { useMutation } from 'urql';
import { ADD_POST_MUTATION } from '../graphql/queries';

interface CreatePostProps {
  userId: number;
  onPostCreated: () => void;
}

export const CreatePost = ({ userId, onPostCreated }: CreatePostProps) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [showForm, setShowForm] = useState(false);

  const [, addPost] = useMutation(ADD_POST_MUTATION);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await addPost({ title, content, userId });

    if (result.data?.addPost) {
      setTitle('');
      setContent('');
      setShowForm(false);
      onPostCreated();
    }
  };

  if (!showForm) {
    return (
      <button className="create-post-btn" onClick={() => setShowForm(true)}>
        + Create New Post
      </button>
    );
  }

  return (
    <div className="create-post-form">
      <h3>Create New Post</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Post content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          required
        />
        <div className="form-actions">
          <button type="submit">Publish</button>
          <button type="button" onClick={() => setShowForm(false)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};