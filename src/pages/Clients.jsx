import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../hooks/useApi';
import api from '../utils/api';

const mockClients = [
  { id: 1, nom: 'Mme Fozao Claire', telephone: '+237 677 123 456', quartier: 'Mvog-Mbi', type: 'Régulier', panierMoyen: 28500, derniereVisite: '2024-06-10' },
  { id: 2, nom: 'M. Nguele Pierre', telephone: '+237 699 234 567', quartier: 'Akwa', type: 'Grossiste', panierMoyen: 95000, derniereVisite: '2024-06-08' },
  { id: 3, nom: 'Mme Tcheutchoua', telephone: '+237 655 345 678', quartier: 'Marché B', type: 'Régulier', panierMoyen: 22000, derniereVisite: '2024-06-11' },
  { id: 4, nom: 'M. Beti Samuel', telephone: '+237 677 456 789', quartier: 'Biyem-Assi', type: 'Occasionnel', panierMoyen: 15500, derniereVisite: '2024-05-28' },
  { id: 5, nom: 'Mme Mfou Esther', telephone: '+237 699 567 890', quartier: 'Bonapriso', type: 'Régulier', panierMoyen: 31000, derniereVisite: '2024-06-09' },
  { id: 6, nom: 'M. Kamdem Robert', telephone: '+237 655 678 901', quartier: 'Banengo', type: 'Régulier', panierMoyen: 19500, derniereVisite: '2024-06-07' },
];

const formatFCFA = (val) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(val) + ' FCFA';

const typeBadgeClass = (type) => {
  const m = { 'Régulier': 'badge--vendeur', 'Grossiste': 'badge--admin', 'Occasionnel': 'badge--proprietaire' };
  return m[type] || '';
};

const Clients = () => {
  const { user, logout } = useAuth();

  const fetchClients = useCallback(async () => {
    try { return await api.get('/clients'); }
    catch { return { data: mockClients }; }
  }, []);

  const { data: clients, loading } = useApi(fetchClients);

  const getBadgeClass = (role) => {
    const map = { ADMIN: 'badge--admin', VENDEUR: 'badge--vendeur', PROPRIETAIRE: 'badge--proprietaire' };
    return map[role] || '';
  };

  return (
    <div className="page">
      <header className="page__header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/dashboard" className="btn btn--secondary">← Dashboard</Link>
          <h1>Clients</h1>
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
                  <th>#</th><th>Nom</th><th>Téléphone</th><th>Quartier</th>
                  <th>Type</th><th>Panier moyen</th><th>Dernière visite</th>
                </tr>
              </thead>
              <tbody>
                {clients?.map((c, i) => (
                  <tr key={c.id}>
                    <td>{i + 1}</td>
                    <td><strong>{c.nom || c.name}</strong></td>
                    <td>{c.telephone || '—'}</td>
                    <td>{c.quartier || '—'}</td>
                    <td><span className={`badge ${typeBadgeClass(c.type)}`}>{c.type}</span></td>
                    <td>{formatFCFA(c.panierMoyen || 0)}</td>
                    <td>{c.derniereVisite ? new Date(c.derniereVisite).toLocaleDateString('fr-FR') : '—'}</td>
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

export default Clients;
