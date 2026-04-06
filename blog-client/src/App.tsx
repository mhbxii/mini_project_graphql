import { useState, useEffect } from 'react';
import { Provider } from 'urql';
import { client } from './graphql/client';
import { Login } from './components/Login';
import { PostList } from './components/PostList';
import { PostDetail } from './components/PostDetail';
import { CreatePost } from './components/CreatePost';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [currentUsername, setCurrentUsername] = useState<string>('');
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userId = localStorage.getItem('userId');
    const username = localStorage.getItem('username');

    if (token && userId && username) {
      setIsAuthenticated(true);
      setCurrentUserId(parseInt(userId));
      setCurrentUsername(username);
    }
  }, []);

  const handleLoginSuccess = (userId: number, username: string) => {
    setIsAuthenticated(true);
    setCurrentUserId(userId);
    setCurrentUsername(username);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    setIsAuthenticated(false);
    setCurrentUserId(null);
    setCurrentUsername('');
  };

  const handlePostCreated = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const handlePostDeleted = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  if (!isAuthenticated) {
    return (
      <Provider value={client}>
        <Login onLoginSuccess={handleLoginSuccess} />
      </Provider>
    );
  }

  return (
    <Provider value={client}>
      <div className="app">
        <header className="app-header">
          <h1>📝 Blog App</h1>
          <div className="user-info">
            <span>Welcome, {currentUsername}</span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        </header>

        <main className="app-main">
          <CreatePost userId={currentUserId!} onPostCreated={handlePostCreated} />
          <PostList onSelectPost={setSelectedPostId} onRefresh={refreshTrigger} />
        </main>

        {selectedPostId && (
          <PostDetail
            postId={selectedPostId}
            currentUserId={currentUserId!}
            onClose={() => setSelectedPostId(null)}
            onPostDeleted={handlePostDeleted}
          />
        )}
      </div>
    </Provider>
  );
}

export default App;