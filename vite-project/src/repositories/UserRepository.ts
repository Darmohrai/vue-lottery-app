import apiClient from '../services/apiClient';
// 1. Імпортуємо НОВІ типи з types.ts
import type {
    User,
    CreateUserDto,
    UpdateUserDto,
    AuthCredentials,
    AuthResponse
} from '../types';

/**
 * Репозиторій для роботи з користувачами (учасниками)
 * Шляхи (endpoints) оновлено відповідно до https://api.escuelajs.co/docs
 */
export const UserRepository = {
    // GET /users
    getAll: () => {
        // 2. Очікуємо масив User[]
        return apiClient.get<User[]>('/users');
    },

    // GET /users/{id}
    getById: (id: string | number) => { // API використовує 'number'
        // 3. Очікуємо одного User
        return apiClient.get<User>(`/users/${id}`);
    },

    // POST /users
    create: (data: CreateUserDto) => {
        // 4. Відправляємо CreateUserDto
        return apiClient.post<User>('/users', data);
    },

    // PUT /users/{id} (Увага: цей API використовує PUT для оновлення, а не PATCH)
    update: (id: string | number, data: UpdateUserDto) => {
        // 5. Відправляємо UpdateUserDto
        return apiClient.put<User>(`/users/${id}`, data);
    },

    // DELETE /users/{id}
    delete: (id: string | number) => {
        return apiClient.delete(`/users/${id}`);
    }
};

/**
 * Репозиторій для роботи з автентифікацією
 */
export const AuthRepository = {
    // POST /auth/login
    login: (credentials: AuthCredentials) => {
        // 6. Відправляємо AuthCredentials (з 'email')
        return apiClient.post<AuthResponse>('/auth/login', credentials);
    }
};