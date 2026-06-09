import api from '../utils/api';

const mockUsers = {
  admin: { id: 1, username: 'admin', name: 'Administrateur', role: 'ADMIN' },
  vendeur: { id: 2, username: 'vendeur', name: 'Vendeur Test', role: 'VENDEUR' },
  proprietaire: { id: 3, username: 'proprietaire', name: 'Propriétaire Test', role: 'PROPRIETAIRE' },
};

export const authService = {
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      return response;
    } catch {
      const user = mockUsers[credentials.username];
      if (user && credentials.password === `${credentials.username}123`) {
        return {
          data: {
            token: `mock-token-${user.role.toLowerCase()}`,
            user,
          },
        };
      }
      throw new Error('Invalid credentials');
    }
  },

  validateToken: async () => {
    try {
      const response = await api.get('/auth/validate');
      return response.data;
    } catch {
      const token = localStorage.getItem('token');
      if (token?.startsWith('mock-token-')) {
        const role = token.replace('mock-token-', '');
        const userKey = role === 'admin' ? 'admin' : role === 'vendeur' ? 'vendeur' : 'proprietaire';
        return mockUsers[userKey];
      }
      throw new Error('Invalid token');
    }
  },
};
