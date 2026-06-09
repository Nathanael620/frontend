import api from '../utils/api';

const mockProducts = [
  { id: 1, name: 'Riz (25kg)', price: 18500, coutAchat: 15000, category: 'Alimentation' },
  { id: 2, name: 'Huile palme (5L)', price: 4500, coutAchat: 3500, category: 'Alimentation' },
  { id: 3, name: 'Sucre (1kg)', price: 800, coutAchat: 600, category: 'Alimentation' },
  { id: 4, name: 'Crédit MTN (500F)', price: 500, coutAchat: 450, category: 'Téléphonie' },
  { id: 5, name: 'Savon OMO (1kg)', price: 1200, coutAchat: 950, category: 'Hygiène' },
  { id: 6, name: 'Farine de maïs (2kg)', price: 1500, coutAchat: 1100, category: 'Alimentation' },
  { id: 7, name: 'Boisson Kadji (casier)', price: 8500, coutAchat: 6800, category: 'Boissons' },
  { id: 8, name: 'Sel iodé (500g)', price: 350, coutAchat: 250, category: 'Alimentation' },
  { id: 9, name: 'Tomate concentrée', price: 700, coutAchat: 500, category: 'Alimentation' },
  { id: 10, name: 'Lait Bonnet Rouge', price: 950, coutAchat: 720, category: 'Alimentation' },
];

const mockClients = [
  { id: 1, name: 'Mme Fozao Claire', telephone: '+237 677 123 456', type: 'Régulier' },
  { id: 2, name: 'M. Nguele Pierre', telephone: '+237 699 234 567', type: 'Grossiste' },
  { id: 3, name: 'Mme Tcheutchoua', telephone: '+237 655 345 678', type: 'Régulier' },
  { id: 4, name: 'M. Beti Samuel', telephone: '+237 677 456 789', type: 'Occasionnel' },
  { id: 5, name: 'Mme Mfou Esther', telephone: '+237 699 567 890', type: 'Régulier' },
  { id: 6, name: 'Client anonyme', telephone: '', type: 'Occasionnel' },
];

const mockBoutiques = [
  { id: 1, nom: 'Boutique Yaoundé', ville: 'Yaoundé', quartier: 'Mvog-Mbi' },
  { id: 2, nom: 'Boutique Bafoussam', ville: 'Bafoussam', quartier: 'Marché B' },
  { id: 3, nom: 'Boutique Douala', ville: 'Douala', quartier: 'Akwa' },
];

const mockPaymentMethods = ['Cash', 'MTN MoMo', 'Orange Money', 'Crédit'];

const mockSales = [
  { id: 1, productId: 1, quantity: 2, clientId: 1, paymentMethod: 'Cash', total: 37000, date: '2024-06-10', boutiqueId: 1 },
  { id: 2, productId: 2, quantity: 5, clientId: 2, paymentMethod: 'MTN MoMo', total: 22500, date: '2024-06-11', boutiqueId: 2 },
];

export const salesService = {
  getProducts: async () => {
    try {
      const response = await api.get('/products');
      return response;
    } catch {
      return { data: mockProducts };
    }
  },

  getClients: async () => {
    try {
      const response = await api.get('/clients');
      return response;
    } catch {
      return { data: mockClients };
    }
  },

  getPaymentMethods: async () => {
    try {
      const response = await api.get('/payment-methods');
      return response;
    } catch {
      return { data: mockPaymentMethods };
    }
  },

  getBoutiques: async () => {
    try {
      const response = await api.get('/boutiques');
      return response;
    } catch {
      return { data: mockBoutiques };
    }
  },

  createSale: async (saleData) => {
    try {
      const response = await api.post('/sales', saleData);
      return response;
    } catch {
      const newSale = {
        id: mockSales.length + 1,
        ...saleData,
        date: new Date().toISOString().split('T')[0],
      };
      mockSales.push(newSale);
      return { data: newSale, status: 201 };
    }
  },

  getSales: async () => {
    try {
      const response = await api.get('/sales');
      return response;
    } catch {
      return { data: mockSales };
    }
  },
};
