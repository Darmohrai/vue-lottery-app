// src/types.ts

// 1. Новий тип User (відповідає GET /users)
export interface User {
    id: number; // API використовує 'number'
    email: string;
    name: string;
    role: 'admin' | 'customer'; // API має поле role
    avatar: string; // API має поле avatar
    [key: string]: any; // Для сортування
}

// 2. Новий тип для форми (відповідає POST /users)
export interface UserFormData {
    name: string;
    email: string;
    password: string;
    avatar: string; // API вимагає аватар
}

// 3. Типи для DTO (Data Transfer Object)
export type CreateUserDto = UserFormData;

// PUT /users/{id} очікує будь-яке з цих полів
export type UpdateUserDto = Partial<Omit<UserFormData, 'password'>>;


// 4. Типи для Автентифікації
// POST /auth/login очікує 'email', а не 'username'
export interface AuthCredentials {
    email: string; // <-- ЗМІНЕНО
    password: string;
}

export interface AuthResponse {
    access_token: string;
    refresh_token: string; // Цей API також повертає refresh_token
}


// --- Типи для сортування (ключі оновлено) ---
export interface SortConfig {
    key: keyof User; // Сортуємо по ключах User (name, email, role)
    direction: 'asc' | 'desc';
}


// --- Старий тип (більше не використовується) ---
export interface FormErrors {
    name?: string;
    email?: string;
    password?: string;
    avatar?: string;
}