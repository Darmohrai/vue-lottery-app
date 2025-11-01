import axios from 'axios';

const apiClient = axios.create({
    //
    // --- ОСЬ ВИПРАВЛЕННЯ ---
    //
    // Вказуємо правильну baseURL з вашого Swagger
    baseURL: 'https://api.escuelajs.co/api/v1',
    //
    // --- КІНЕЦЬ ВИПРАВЛЕННЯ ---
    //
    headers: {
        'Content-Type': 'application/json'
    }
});

// Інтерсептор для автоматичного додавання JWT токена
apiClient.interceptors.request.use(config => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
        // Цей API очікує 'access_token', а не 'jwt_token' у localStorage,
        // але ми будемо зберігати його під 'jwt_token' для узгодженості
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default apiClient;