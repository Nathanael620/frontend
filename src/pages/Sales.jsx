import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { salesService } from '../services/salesService';
import SaleForm from '../components/SaleForm';
import './Sales.css';

const Sales = () => {
  const { user, logout, hasRole } = useAuth();
  const [products, setProducts] = useState([]);
  const [clients, setClients] = useState([]);
  const [boutiques, setBoutiques] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const [prodRes, cliRes, boutRes, methRes] = await Promise.all([
        salesService.getProducts(),
        salesService.getClients(),
        salesService.getBoutiques(),
        salesService.getPaymentMethods(),
      ]);
      setProducts(prodRes.data || []);
      setClients(cliRes.data || []);
      setBoutiques(boutRes.data || []);
      setPaymentMethods(methRes.data || []);
    };
    fetchData();
  }, []);

  const handleSubmit = async (saleData) => {
    setLoading(true);
    setSuccess('');
    setError('');
    try {
      await salesService.createSale(saleData);
      setSuccess('✅ Vente enregistrée avec succès !');
    } catch {
      setError("❌ Erreur lors de l'enregistrement. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  const getBadgeClass = (role) => {
    const map = { ADMIN: 'badge--admin', VENDEUR: 'badge--vendeur', PROPRIETAIRE: 'badge--proprietaire' };
    return map[role] || '';
  };

  return (
    <div className="sales-page">
      <header className="sales-page__header">
        <div className="sales-page__title">
          <Link to="/dashboard" className="btn btn--secondary">← Dashboard</Link>
          <h1>Saisie des ventes</h1>
        </div>
        <div className="user-info">
          <span>{user?.name || user?.username}</span>
          <span className={`badge ${getBadgeClass(user?.role)}`}>{user?.role}</span>
          <button onClick={logout} className="btn btn--secondary">Déconnexion</button>
        </div>
      </header>

      <main className="sales-page__content">
        <div className="sales-form-container">
          <h2>Nouvelle vente</h2>
          {success && <div className="success-message">{success}</div>}
          {error && <div className="error-message">{error}</div>}
          <SaleForm
            products={products}
            clients={clients}
            boutiques={boutiques}
            paymentMethods={paymentMethods}
            onSubmit={handleSubmit}
            loading={loading}
          />
        </div>
      </main>
    </div>
  );
};

export default Sales;
