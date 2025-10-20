export interface Participant {
    id: string;
    name: string;
    dob: string;
    email: string;
    phone: string;
    // Додаємо індексну сигнатуру для сортування
    [key: string]: any;
}

export interface FormErrors {
    name?: string;
    dob?: string;
    email?: string;
    phone?: string;
}

// Новий тип для конфігурації сортування
export interface SortConfig {
    key: keyof Participant;
    direction: 'asc' | 'desc';
}