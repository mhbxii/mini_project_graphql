import { useState } from 'react';
import { useMutation } from 'urql';
import { LOGIN_MUTATION } from '../graphql/queries';
import type { LoginResponse } from '../types';

interface LoginProps {
  onLoginSuccess: (userId: number, username: string) => void;
}

export const Login = ({ onLoginSuccess }: LoginProps) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [, executeMutation] = useMutation(LOGIN_MUTATION);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const result = await executeMutation({ username, password });

    if (result.error) {
      setError('Network error. Please try again.');
      return;
    }

    const loginData: LoginResponse = result.data?.login;

    if (loginData.success && loginData.token) {
      localStorage.setItem('authToken', loginData.token);
      localStorage.setItem('userId', loginData.userId!.toString());
      localStorage.setItem('username', loginData.username!);
      onLoginSuccess(loginData.userId!, loginData.username!);
    } else {
      setError(loginData.error || 'Login failed');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Blog Login</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit">Login</button>
        </form>
        <p className="hint">
          Hint: alice, bob, charlie, or diana / password123
        </p>
      </div>
    </div>
  );
};