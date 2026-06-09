import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../hooks/useApi';
import api from '../utils/api';

const mockProduits = [
  { id: 1, nom: 'Riz (25kg)', categorie: 'Alimentation', prix: 18500, coutAchat: 15000, fournisseur: 'SCTM Douala' },
  { id: 2, nom: 'Huile palme (5L)', categorie: 'Alimentation', prix: 4500, coutAchat: 3500, fournisseur: 'Fokou SA' },
  { id: 3, nom: 'Sucre (1kg)', categorie: 'Alimentation', prix: 800, coutAchat: 600, fournisseur: 'SCTM Douala' },
  { id: 4, nom: 'Crédit MTN (500F)', categorie: 'Téléphonie', prix: 500, coutAchat: 450, fournisseur: 'MTN Cameroun' },
  { id: 5, nom: 'Savon OMO (1kg)', categorie: 'Hygiène', prix: 1200, coutAchat: 950, fournisseur: 'Nestlé Cameroun' },
  { id: 6, nom: 'Farine de maïs (2kg)', categorie: 'Alimentation', prix: 1500, coutAchat: 1100, fournisseur: 'Alucam Edéa' },
  { id: 7, nom: 'Boisson Kadji (casier)', categorie: 'Boissons', prix: 8500, coutAchat: 6800, fournisseur: 'SABC Bafoussam' },
  { id: 8, nom: 'Sel iodé (500g)', categorie: 'Alimentation', prix: 350, coutAchat: 250, fournisseur: 'Fokou SA' },
  { id: 9, nom: 'Tomate concentrée', categorie: 'Alimentation', prix: 700, coutAchat: 500, fournisseur: 'SCTM Douala' },
  { id: 10, nom: 'Lait Bonnet Rouge', categorie: 'Alimentation', prix: 950, coutAchat: 720, fournisseur: 'Nestlé Cameroun' },
];

const formatFCFA = (val) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(val) + ' FCFA';

const Produits = () => {
  const { user, logout } = useAuth();

  const fetchProduits = useCallback(async () => {
    try { return await api.get('/produits'); }
    catch { return { data: mockProduits }; }
  }, []);

  const { data: produits, loading } = useApi(fetchProduits);

  const getBadgeClass = (role) => {
    const map = { ADMIN: 'badge--admin', VENDEUR: 'badge--vendeur', PROPRIETAIRE: 'badge--proprietaire' };
    return map[role] || '';
  };

  return (
    <div className="page">
      <header className="page__header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/dashboard" className="btn btn--secondary">← Dashboard</Link>
          <h1>Catalogue Produits</h1>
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
                  <th>#</th>
                  <th>Produit</th>
                  <th>Catégorie</th>
                  <th>Prix vente</th>
                  <th>Coût achat</th>
                  <th>Marge %</th>
                  <th>Fournisseur</th>
                </tr>
              </thead>
              <tbody>
                {produits?.map((p, i) => {
                  const marge = p.coutAchat ? Math.round(((p.prix - p.coutAchat) / p.prix) * 100) : 0;
                  return (
                    <tr key={p.id}>
                      <td>{i + 1}</td>
                      <td><strong>{p.nom || p.name}</strong></td>
                      <td><span className="tag">{p.categorie || p.category}</span></td>
                      <td>{formatFCFA(p.prix || p.price)}</td>
                      <td>{formatFCFA(p.coutAchat || 0)}</td>
                      <td>
                        <span className={`marge-badge ${marge >= 20 ? 'marge-badge--good' : marge >= 10 ? 'marge-badge--ok' : 'marge-badge--low'}`}>
                          {marge}%
                        </span>
                      </td>
                      <td>{p.fournisseur || p.fournisseur_principal || '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default Produits;
