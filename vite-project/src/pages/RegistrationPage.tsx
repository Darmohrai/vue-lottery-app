import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ParticipantForm from '../components/ParticipantForm';
import { UserRepository } from '../repositories/UserRepository';
import type { CreateUserDto } from '../types';

const RegistrationPage: React.FC = () => {
    const [apiError, setApiError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (data: CreateUserDto) => {
        setApiError(null);
        try {
            await UserRepository.create(data);
            // Успішна реєстрація
            setIsSuccess(true);
            // Перенаправляємо на сторінку логіну через 3 секунди
            setTimeout(() => {
                navigate('/login');
            }, 3000);

        } catch (error: any) {
            console.error(error);
            // Обробляємо помилки від API (наприклад, дублікат email)
            if (error.response && error.response.data && error.response.data.message) {
                // 'message' - це поле, яке повертає Platzi API
                setApiError(error.response.data.message);
            } else {
                setApiError('Сталася помилка. Спробуйте пізніше.');
            }
        }
    };

    if (isSuccess) {
        return (
            <div className="bg-white p-8 rounded-lg shadow-md max-w-lg mx-auto text-center">
                <h2 className="text-2xl font-bold text-green-600 mb-4">
                    Реєстрація успішна!
                </h2>
                <p className="text-gray-700">
                    Зараз ми перенаправимо вас на сторінку логіну...
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white p-8 rounded-lg shadow-md max-w-lg mx-auto">
            <ParticipantForm
                onAddParticipant={handleRegister}
                apiError={apiError}
                // Ми не передаємо 'existingParticipant',
                // тому форма буде в режимі "Створення"
            />
        </div>
    );
};

export default RegistrationPage;