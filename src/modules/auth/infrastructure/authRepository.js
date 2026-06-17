import axios from 'axios';

// Usamos tu base URL de Azure
const API_BASE_URL = 'https://plantsync-backend-a8c5cbd9c5bggfg3.mexicocentral-01.azurewebsites.net/api/v1';

export const authRepository = {
  async signIn(credentials) {
    const response = await axios.post(`${API_BASE_URL}/authentication/sign-in`, credentials);
    return response.data; // Debería devolver el token y datos del usuario
  }
};
