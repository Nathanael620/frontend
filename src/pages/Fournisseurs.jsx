import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../hooks/useApi';
import api from '../utils/api';

const mockFournisseurs = [
  { id: 1, nom: 'SCTM Douala', ville: 'Douala', telephone: '+237 699 100 200', delaiMoyen: 2, note: 9.4, volumeTotal: 4500000 },
  { id: 2, nom: 'Alucam Edéa', ville: 'Edéa', telephone: '+237 677 200 300', delaiMoyen: 3, note: 9.1, volumeTotal: 3200000 },
  { id: 3, nom: 'SABC Bafoussam', ville: 'Bafoussam', telephone: '+237 655 300 400', delaiMoyen: 4, note: 8.8, volumeTotal: 2800000 },
  { id: 4, nom: 'Nestlé Cameroun', ville: 'Douala', telephone: '+237 699 400 500', delaiMoyen: 3, note: 8.5, volumeTotal: 2100000 },
  { id: 5, nom: 'Fokou SA', ville: 'Yaoundé', telephone: '+237 677 500 600', delaiMoyen: 5, note: 8.2, volumeTotal: 1800000 },
];

const formatFCFA = (val) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(val) + ' FCFA';

const NoteStars = ({ note }) => {
  const pct = (note / 10) * 100;
  const color = note >= 9 ? '#10b981' : note >= 8 ? '#f59e0b' : '#ef4444';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
      <div style={{ width: 60, height: 8, background: '#e5e7eb', borderRadius: 4 }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 4 }} />
      </div>
      <span style={{ fontWeight: 600, color }}>{note}/10</span>
    </div>
  );
};

const Fournisseurs = () => {
  const { user, logout } = useAuth();

  const fetchFournisseurs = useCallback(async () => {
    try { return await api.get('/fournisseurs'); }
    catch { return { data: mockFournisseurs }; }
  }, []);

  const { data: fournisseurs, loading } = useApi(fetchFournisseurs);

  const getBadgeClass = (role) => {
    const map = { ADMIN: 'badge--admin', VENDEUR: 'badge--vendeur', PROPRIETAIRE: 'badge--proprietaire' };
    return map[role] || '';
  };

  return (
    <div className="page">
      <header className="page__header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/dashboard" className="btn btn--secondary">← Dashboard</Link>
          <h1>Fournisseurs</h1>
        </div>
        <div className="user-info">
          <span>{user?.name || user?.username}</span>
          <span className={`badge ${getBadgeClass(user?.role)}`}>{user?.role}</span>
          <button onClick={logout} className="btn btn--secondary">Déconnexion</button>
        </div>
      </header>

      <main style={{ padding: '1.5rem' }}>
        {loading ? (
          <div className="chart-loading">Chargement...</div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Rang</th><th>Fournisseur</th><th>Ville</th>
                  <th>Téléphone</th><th>Délai moyen (j)</th>
                  <th>Fiabilité</th><th>Volume total</th>
                </tr>
              </thead>
              <tbody>
                {fournisseurs?.map((f, i) => (
                  <tr key={f.id}>
                    <td><strong>#{i + 1}</strong></td>
                    <td><strong>{f.nom || f.name}</strong></td>
                    <td>{f.ville}</td>
                    <td>{f.telephone}</td>
                    <td style={{ textAlign: 'center' }}>{f.delaiMoyen || f.delai_livraison_moyen_j} j</td>
                    <td><NoteStars note={f.note || f.note_fiabilite} /></td>
                    <td>{formatFCFA(f.volumeTotal || 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default Fournisseurs;
