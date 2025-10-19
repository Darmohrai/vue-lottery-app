// src/types.ts

// Описуємо одного учасника лотереї
export interface Participant {
    id: string; // Унікальний ID, потрібен для React
    name: string;
    dob: string; // Дата народження, yyyy-mm-dd
    email: string;
    phone: string;
}

// Описуємо, як виглядає об'єкт з помилками для нашої форми
export interface FormErrors {
    name?: string;
    dob?: string;
    email?: string;
    phone?: string;
}