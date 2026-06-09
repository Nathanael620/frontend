import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';

vi.mock('../context/AuthContext', async () => {
  const actual = await vi.importActual('../context/AuthContext');
  return {
    ...actual,
    useAuth: vi.fn(),
  };
});

vi.mock('../services/kpiService', () => ({
  kpiService: {
    getKpis: vi.fn(() => Promise.resolve({ data: { totalRevenue: 125000, totalOrders: 1250, averageBasket: 100, growth: 12.5 } })),
    getMonthlyRevenue: vi.fn(() => Promise.resolve({ data: [] })),
    getTopProducts: vi.fn(() => Promise.resolve({ data: [] })),
    getStorePerformance: vi.fn(() => Promise.resolve({ data: [] })),
    getPaymentDistribution: vi.fn(() => Promise.resolve({ data: [] })),
    getSalesBySeason: vi.fn(() => Promise.resolve({ data: [] })),
    getProfitMargin: vi.fn(() => Promise.resolve({ data: [] })),
    getTopSuppliers: vi.fn(() => Promise.resolve({ data: [] })),
    getStockRotation: vi.fn(() => Promise.resolve({ data: [] })),
    getLoyalClients: vi.fn(() => Promise.resolve({ data: [] })),
    getCLV: vi.fn(() => Promise.resolve({ data: [] })),
    getStockoutRate: vi.fn(() => Promise.resolve({ data: [] })),
  },
}));

const { useAuth } = await import('../context/AuthContext');

describe('Dashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({
      user: { name: 'Admin Test', role: 'ADMIN' },
      logout: vi.fn(),
      hasRole: (role) => role === 'ADMIN',
      loading: false,
      isAuthenticated: true,
    });
  });

  it('affiche le titre du dashboard', async () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );
    expect(screen.getByText(/tableau de bord décisionnel/i)).toBeDefined();
  });

  it('affiche les 3 KPIs principaux', async () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/chiffre d'affaires total/i)).toBeDefined();
      expect(screen.getByText(/total commandes/i)).toBeDefined();
      expect(screen.getByText(/panier moyen/i)).toBeDefined();
    });
  });

  it('affiche les 3 KPIs additionnels', async () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/marge bénéficiaire/i)).toBeDefined();
      expect(screen.getByText(/taux de rupture/i)).toBeDefined();
      expect(screen.getByText(/clv moyen/i)).toBeDefined();
    });
  });

  it('affiche les 11 graphiques pour un ADMIN', async () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/chiffre d'affaires mensuel/i)).toBeDefined();
      expect(screen.getByText(/produits les plus vendus/i)).toBeDefined();
      expect(screen.getByText(/performance des boutiques/i)).toBeDefined();
      expect(screen.getByText(/répartition des paiements/i)).toBeDefined();
      expect(screen.getByText(/ventes par saison/i)).toBeDefined();
      expect(screen.getByText(/marge bénéficiaire mensuelle/i)).toBeDefined();
      expect(screen.getByText(/fournisseurs les plus fiables/i)).toBeDefined();
      expect(screen.getByText(/rotation des stocks/i)).toBeDefined();
      expect(screen.getByText(/clients fidèles/i)).toBeDefined();
      expect(screen.getByText(/valeur vie client \(clv\)/i)).toBeDefined();
      expect(screen.getByText(/taux de rupture de stock/i)).toBeDefined();
    });
  });

  it('masque les graphiques pour un VENDEUR', async () => {
    useAuth.mockReturnValue({
      user: { name: 'Vendeur Test', role: 'VENDEUR' },
      logout: vi.fn(),
      hasRole: (role) => role === 'VENDEUR',
      loading: false,
      isAuthenticated: true,
    });

    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText(/visualisations détaillées/i)).toBeNull();
    });
  });
});
