export const LOGIN_MUTATION = `
  mutation Login($username: String!, $password: String!) {
    login(username: $username, password: $password) {
      success
      token
      userId
      username
      error
    }
  }
`;

export const GET_POSTS_QUERY = `
  query GetPosts($page: Int!, $pageSize: Int!) {
    posts(page: $page, pageSize: $pageSize) {
      id
      title
      content
      createdAt
      user {
        id
        username
      }
      comments {
        id
        content
      }
    }
  }
`;

export const GET_POST_QUERY = `
  query GetPost($id: Int!) {
    post(id: $id) {
      id
      title
      content
      createdAt
      user {
        id
        username
      }
      comments {
        id
        content
        createdAt
        user {
          id
          username
        }
      }
    }
  }
`;

export const ADD_POST_MUTATION = `
  mutation AddPost($title: String!, $content: String!, $userId: Int!) {
    addPost(title: $title, content: $content, userId: $userId) {
      id
      title
      content
      createdAt
    }
  }
`;

export const ADD_COMMENT_MUTATION = `
  mutation AddComment($content: String!, $postId: Int!, $userId: Int!) {
    addComment(content: $content, postId: $postId, userId: $userId) {
      id
      content
      createdAt
      user {
        username
      }
    }
  }
`;

export const DELETE_POST_MUTATION = `
  mutation DeletePost($id: Int!) {
    deletePost(id: $id)
  }
`;

export const COMMENT_ADDED_SUBSCRIPTION = `
  subscription OnCommentAdded($postId: Int!) {
    commentAdded(postId: $postId) {
      id
      content
      createdAt
      user {
        id
        username
      }
    }
  }
`;