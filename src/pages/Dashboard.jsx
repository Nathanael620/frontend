import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { kpiService } from '../services/kpiService';
import { useApi } from '../hooks/useApi';
import KPICard from '../components/KPICard';
import MonthlyRevenueChart from '../components/MonthlyRevenueChart';
import TopProductsChart from '../components/TopProductsChart';
import StorePerformanceChart from '../components/StorePerformanceChart';
import PaymentDistributionChart from '../components/PaymentDistributionChart';
import SalesBySeasonChart from '../components/SalesBySeasonChart';
import ProfitMarginChart from '../components/ProfitMarginChart';
import TopSuppliersChart from '../components/TopSuppliersChart';
import StockRotationChart from '../components/StockRotationChart';
import LoyalClientsChart from '../components/LoyalClientsChart';
import CLVChart from '../components/CLVChart';
import StockoutRateChart from '../components/StockoutRateChart';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout, hasRole } = useAuth();

  const fetchKpis = useCallback(() => kpiService.getKpis(), []);
  const fetchMonthlyRevenue = useCallback(() => kpiService.getMonthlyRevenue(), []);
  const fetchTopProducts = useCallback(() => kpiService.getTopProducts(5), []);
  const fetchStorePerformance = useCallback(() => kpiService.getStorePerformance(), []);
  const fetchPaymentDistribution = useCallback(() => kpiService.getPaymentDistribution(), []);
  const fetchSalesBySeason = useCallback(() => kpiService.getSalesBySeason(), []);
  const fetchProfitMargin = useCallback(() => kpiService.getProfitMargin(), []);
  const fetchTopSuppliers = useCallback(() => kpiService.getTopSuppliers(5), []);
  const fetchStockRotation = useCallback(() => kpiService.getStockRotation(), []);
  const fetchLoyalClients = useCallback(() => kpiService.getLoyalClients(5), []);
  const fetchCLV = useCallback(() => kpiService.getCLV(5), []);
  const fetchStockoutRate = useCallback(() => kpiService.getStockoutRate(), []);

  const { data: kpis, loading: kpisLoading } = useApi(fetchKpis, [fetchKpis]);
  const { data: monthlyRevenue } = useApi(fetchMonthlyRevenue, [fetchMonthlyRevenue]);
  const { data: topProducts } = useApi(fetchTopProducts, [fetchTopProducts]);
  const { data: storePerformance } = useApi(fetchStorePerformance, [fetchStorePerformance]);
  const { data: paymentDistribution } = useApi(fetchPaymentDistribution, [fetchPaymentDistribution]);
  const { data: salesBySeason } = useApi(fetchSalesBySeason, [fetchSalesBySeason]);
  const { data: profitMargin } = useApi(fetchProfitMargin, [fetchProfitMargin]);
  const { data: topSuppliers } = useApi(fetchTopSuppliers, [fetchTopSuppliers]);
  const { data: stockRotation } = useApi(fetchStockRotation, [fetchStockRotation]);
  const { data: loyalClients } = useApi(fetchLoyalClients, [fetchLoyalClients]);
  const { data: clv } = useApi(fetchCLV, [fetchCLV]);
  const { data: stockoutRate } = useApi(fetchStockoutRate, [fetchStockoutRate]);

  const getBadgeClass = (role) => {
    switch (role) {
      case 'ADMIN': return 'badge--admin';
      case 'VENDEUR': return 'badge--vendeur';
      case 'PROPRIETAIRE': return 'badge--proprietaire';
      default: return '';
    }
  };

  const avgProfitMargin = profitMargin?.length
    ? Math.round(profitMargin.reduce((sum, m) => sum + m.profitMargin, 0) / profitMargin.length)
    : 0;

  const avgStockoutRate = stockoutRate?.length
    ? (stockoutRate.reduce((sum, m) => sum + m.stockoutRate, 0) / stockoutRate.length).toFixed(1)
    : 0;

  const avgCLV = clv?.length
    ? Math.round(clv.reduce((sum, c) => sum + c.clv, 0) / clv.length)
    : 0;

  const formatFCFA = (val) =>
    new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(val || 0) + ' FCFA';

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <h1>Tableau de bord décisionnel</h1>
        <div className="user-info">
          <span>Bienvenue, {user?.name || user?.username}</span>

          <span className={`badge ${getBadgeClass(user?.role)}`}>
            {user?.role}
          </span>

          {(hasRole('VENDEUR') || hasRole('ADMIN')) && (
            <Link to="/sales" className="btn btn--primary">
              🛒 Nouvelle vente
            </Link>
          )}

          <button
            onClick={logout}
            className="btn btn--secondary"
          >
            Déconnexion
          </button>
        </div>
      </header>

      <section className="dashboard__kpi-section">
        <h2>KPIs Généraux</h2>
        <div className="kpi-grid">
          <KPICard
            title="Chiffre d'affaires total"
            value={kpisLoading ? '...' : `${formatFCFA(kpis?.totalRevenue)}`}
            icon="💰"
            trend="up"
            trendValue={`${kpis?.growth || 0}%`}
            color="success"
          />
          <KPICard
            title="Total commandes"
            value={kpisLoading ? '...' : kpis?.totalOrders || 0}
            icon="📦"
            trend="up"
            trendValue="12%"
            color="primary"
          />
          <KPICard
            title="Panier moyen"
            value={kpisLoading ? '...' : `${formatFCFA(kpis?.averageBasket)}`}
            icon="🛒"
            trend="up"
            trendValue="8%"
            color="warning"
          />
          <KPICard
            title="Marge bénéficiaire"
            value={profitMargin ? `${avgProfitMargin} %` : '...'}
            icon="📊"
            trend="up"
            trendValue="3%"
            color="success"
          />
          <KPICard
            title="Taux de rupture"
            value={stockoutRate ? `${avgStockoutRate} %` : '...'}
            icon="⚠️"
            trend="down"
            trendValue="1.2%"
            color="danger"
          />
          <KPICard
            title="CLV moyen"
            value={clv ? `${formatFCFA(avgCLV)}` : '...'}
            icon="👥"
            trend="up"
            trendValue="5%"
            color="primary"
          />
        </div>
      </section>

      {(hasRole('ADMIN') || hasRole('PROPRIETAIRE')) && (
        <section className="dashboard__charts-section">
          <h2>Visualisations détaillées</h2>
          <div className="charts-grid">
            <MonthlyRevenueChart data={monthlyRevenue} />
            <TopProductsChart data={topProducts} />
            <StorePerformanceChart data={storePerformance} />
            <PaymentDistributionChart data={paymentDistribution} />
            <SalesBySeasonChart data={salesBySeason} />
            <ProfitMarginChart data={profitMargin} />
            <TopSuppliersChart data={topSuppliers} />
            <StockRotationChart data={stockRotation} />
            <LoyalClientsChart data={loyalClients} />
            <CLVChart data={clv} />
            <StockoutRateChart data={stockoutRate} />
          </div>
        </section>
      )}
    </div>
  );
};

export default Dashboard;
