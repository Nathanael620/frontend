import api from '../utils/api';

const mockKpiData = {
  monthlyRevenue: [
    { month: 'Jan', revenue: 2850000 },
    { month: 'Fev', revenue: 3120000 },
    { month: 'Mar', revenue: 2980000 },
    { month: 'Avr', revenue: 3450000 },
    { month: 'Mai', revenue: 4200000 },
    { month: 'Jun', revenue: 3890000 },
  ],
  topProducts: [
    { name: 'Riz (25kg)', sales: 342 },
    { name: 'Huile palme (5L)', sales: 289 },
    { name: 'Sucre (1kg)', sales: 256 },
    { name: 'Crédit MTN (500F)', sales: 234 },
    { name: 'Savon OMO', sales: 198 },
    { name: 'Farine de maïs', sales: 187 },
    { name: 'Boisson Kadji', sales: 165 },
    { name: 'Sel iodé', sales: 143 },
    { name: 'Tomate concentrée', sales: 129 },
    { name: 'Lait Bonnet Rouge', sales: 112 },
  ],
  storePerformance: [
    { store: 'Yaoundé', revenue: 8450000, orders: 412 },
    { store: 'Bafoussam', revenue: 6230000, orders: 298 },
    { store: 'Douala', revenue: 5810000, orders: 276 },
  ],
  paymentDistribution: [
    { method: 'Cash', count: 523, amount: 9200000 },
    { method: 'MTN MoMo', count: 287, amount: 6450000 },
    { method: 'Orange Money', count: 146, amount: 3210000 },
    { method: 'Crédit', count: 30, amount: 630000 },
  ],
  salesBySeason: [
    { season: 'Saison sèche (Nov–Avr)', sales: 11200000 },
    { season: 'Saison des pluies (Mai–Oct)', sales: 9290000 },
  ],
  profitMargin: [
    { month: 'Jan', profitMargin: 18 },
    { month: 'Fev', profitMargin: 21 },
    { month: 'Mar', profitMargin: 19 },
    { month: 'Avr', profitMargin: 23 },
    { month: 'Mai', profitMargin: 22 },
    { month: 'Jun', profitMargin: 25 },
  ],
  topSuppliers: [
    { name: 'SCTM Douala', reliability: 94, avgDelay: 2 },
    { name: 'Alucam Edéa', reliability: 91, avgDelay: 3 },
    { name: 'SABC Bafoussam', reliability: 88, avgDelay: 4 },
    { name: 'Nestlé Cameroun', reliability: 85, avgDelay: 3 },
    { name: 'Fokou SA', reliability: 82, avgDelay: 5 },
  ],
  stockRotation: [
    { product: 'Riz (25kg)', rotation: 12.4 },
    { product: 'Crédit MTN', rotation: 18.2 },
    { product: 'Huile palme', rotation: 9.7 },
    { product: 'Sucre', rotation: 8.3 },
    { product: 'Savon OMO', rotation: 6.1 },
  ],
  loyalClients: [
    { name: 'Mme Fozao Claire', orders: 47 },
    { name: 'M. Nguele Pierre', orders: 41 },
    { name: 'Mme Tcheutchoua', orders: 38 },
    { name: 'M. Beti Samuel', orders: 34 },
    { name: 'Mme Mfou Esther', orders: 29 },
  ],
  clv: [
    { client: 'Mme Fozao Claire', clv: 1250000 },
    { client: 'M. Nguele Pierre', clv: 980000 },
    { client: 'Mme Tcheutchoua', clv: 870000 },
    { client: 'M. Beti Samuel', clv: 745000 },
    { client: 'Mme Mfou Esther', clv: 620000 },
  ],
  stockoutRate: [
    { month: 'Jan', stockoutRate: 5.2 },
    { month: 'Fev', stockoutRate: 3.8 },
    { month: 'Mar', stockoutRate: 6.1 },
    { month: 'Avr', stockoutRate: 2.9 },
    { month: 'Mai', stockoutRate: 4.5 },
    { month: 'Jun', stockoutRate: 2.1 },
  ],
};

const mockKpis = {
  totalRevenue: 20490000,
  totalOrders: 986,
  averageBasket: 20780,
  growth: 14.3,
};

export const kpiService = {
  getKpis: async () => {
    try {
      const response = await api.get('/kpis');
      return response;
    } catch {
      return { data: mockKpis };
    }
  },

  getMonthlyRevenue: async () => {
    try {
      const response = await api.get('/kpis/monthly-revenue');
      return response;
    } catch {
      return { data: mockKpiData.monthlyRevenue };
    }
  },

  getTopProducts: async (limit = 5) => {
    try {
      const response = await api.get(`/kpis/top-products?limit=${limit}`);
      return response;
    } catch {
      return { data: mockKpiData.topProducts.slice(0, limit) };
    }
  },

  getStorePerformance: async () => {
    try {
      const response = await api.get('/kpis/store-performance');
      return response;
    } catch {
      return { data: mockKpiData.storePerformance };
    }
  },

  getPaymentDistribution: async () => {
    try {
      const response = await api.get('/kpis/payment-distribution');
      return response;
    } catch {
      return { data: mockKpiData.paymentDistribution };
    }
  },

  getSalesBySeason: async () => {
    try {
      const response = await api.get('/kpis/sales-by-season');
      return response;
    } catch {
      return { data: mockKpiData.salesBySeason };
    }
  },

  getProfitMargin: async () => {
    try {
      const response = await api.get('/kpis/profit-margin');
      return response;
    } catch {
      return { data: mockKpiData.profitMargin };
    }
  },

  getTopSuppliers: async (limit = 5) => {
    try {
      const response = await api.get(`/kpis/top-suppliers?limit=${limit}`);
      return response;
    } catch {
      return { data: mockKpiData.topSuppliers.slice(0, limit) };
    }
  },

  getStockRotation: async () => {
    try {
      const response = await api.get('/kpis/stock-rotation');
      return response;
    } catch {
      return { data: mockKpiData.stockRotation };
    }
  },

  getLoyalClients: async (limit = 5) => {
    try {
      const response = await api.get(`/kpis/loyal-clients?limit=${limit}`);
      return response;
    } catch {
      return { data: mockKpiData.loyalClients.slice(0, limit) };
    }
  },

  getCLV: async (limit = 5) => {
    try {
      const response = await api.get(`/kpis/clv?limit=${limit}`);
      return response;
    } catch {
      return { data: mockKpiData.clv.slice(0, limit) };
    }
  },

  getStockoutRate: async () => {
    try {
      const response = await api.get('/kpis/stockout-rate');
      return response;
    } catch {
      return { data: mockKpiData.stockoutRate };
    }
  },
};
