import { useState } from 'react';
import { User, Lock, Mic } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    // For demo purposes, accept any non-empty credentials
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-md p-8 animate-scale-in">
        {/* Logo/Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center animate-float">
            <Mic className="w-10 h-10 text-primary-foreground" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-2 gradient-text">
          Automatic Pronunciation
        </h1>
        <h2 className="text-2xl font-bold text-center mb-8 gradient-text">
          Detector
        </h2>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username Input */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
              <User className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="neon-input pl-12 text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
              <Lock className="w-5 h-5" />
            </div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="neon-input pl-12 text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Helper Text */}
          <p className="text-xs text-muted-foreground text-center">
            Use any username/password for demo
          </p>

          {/* Error Message */}
          {error && (
            <p className="text-destructive text-sm text-center animate-fade-in">
              {error}
            </p>
          )}

          {/* Login Button */}
          <button type="submit" className="neon-button w-full">
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-muted-foreground text-sm mt-8">
          Automatic Pronunciation Detector
        </p>
      </div>
    </div>
  );
}
