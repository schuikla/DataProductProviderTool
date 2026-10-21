import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const success = await login(username, password);

    if (success) {
      navigate('/services');
    } else {
      setError("Invalid username or password.");
    }
    setLoading(false);
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 bg-slate-50">
      <div className="relative w-full max-w-md p-8 bg-white border border-slate-200 rounded-2xl shadow-xl">

        <div className="absolute -top-3 left-6 bg-purple-700 text-white px-3.5 py-1 text-xs font-bold rounded-lg shadow-sm">
          LOGIN
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-6">

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl font-medium">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label htmlFor="username-input" className="text-sm font-bold text-slate-700">
              USERNAME:
            </label>
            <input
              id="username-input"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="username"
              className="px-4 py-2.5 text-slate-800 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-purple-600 focus:border-purple-600 shadow-sm transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password-input" className="text-sm font-bold text-slate-700">
              PASSWORD:
            </label>
            <input
              id="password-input"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              className="px-4 py-2.5 text-slate-800 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-purple-600 focus:border-purple-600 shadow-sm transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="self-center mt-2 px-8 py-2.5 font-bold text-white bg-purple-700 rounded-xl hover:bg-purple-800 transition-colors shadow-sm disabled:opacity-50"
          >
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
};