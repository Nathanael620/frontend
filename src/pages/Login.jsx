import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

// Dans Login.jsx — ajouter un état loading
const [loading, setLoading] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);           // ← Affiche "Connexion en cours..."
  const result = await login(credentials);
  setLoading(false);          // ← Remet le bouton normal
  if (!result.success) setError(result.error);
};

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Connexion</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Nom d'utilisateur</label>
            <input
              type="text"
              id="username"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              required
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
             {loading ? '⏳ Connexion en cours...' : 'Se connecter'}
          </button>
        </form>

        <div className="mock-credentials">
          <p>Comptes de test :</p>
          <small>admin/admin123 (ADMIN)</small>
          <small>vendeur/vendeur123 (VENDEUR)</small>
          <small>proprietaire/proprietaire123 (PROPRIETAIRE)</small>
        </div>
      </div>
    </div>
  );
};

export default Login;