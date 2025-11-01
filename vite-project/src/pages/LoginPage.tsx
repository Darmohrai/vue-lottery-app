import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';

import { AuthRepository } from '../repositories/UserRepository';
import type { AuthCredentials } from '../types'; // 1. Тип вже оновлено (очікує 'email')
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

// 2. Схема валідації оновлена (email замість username)
const loginSchema = yup.object().shape({
    email: yup.string().email('Введіть коректний email').required("Email є обов'язковим"),
    password: yup.string().required("Пароль є обов'язковим"),
});

const LoginPage: React.FC = () => {
    const [apiError, setApiError] = useState<string | null>(null);
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm<AuthCredentials>({
        resolver: yupResolver(loginSchema)
    });

    const onSubmit = async (data: AuthCredentials) => {
        setApiError(null);
        try {
            // 3. Відправляємо 'email' та 'password'
            const response = await AuthRepository.login(data);

            // 4. Зберігаємо 'access_token'
            localStorage.setItem('jwt_token', response.data.access_token);

            window.dispatchEvent(new Event('storage'));
            navigate('/lottery');
        } catch (err: any) {
            console.error(err);
            if (err.response && err.response.status === 401) {
                setApiError('Невірний email або пароль');
            } else {
                setApiError('Сталася помилка. Спробуйте пізніше.');
            }
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Login
            </h2>
            <p className="text-center text-gray-500 mb-4">
                (Приклад даних з API:<br/>
                email: `john@mail.com`, password: `changeme`)
            </p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="grid grid-cols-1 gap-6">
                    <Input
                        // 5. Оновлюємо поля
                        label="Email"
                        id="email"
                        type="email"
                        {...register('email')}
                        error={errors.email?.message}
                    />
                    <Input
                        label="Пароль (Password)"
                        id="password"
                        type="password"
                        {...register('password')}
                        error={errors.password?.message}
                    />
                    {apiError && (
                        <p className="mt-1 text-sm text-red-600 text-center">{apiError}</p>
                    )}
                </div>
                <div className="flex justify-center mt-8">
                    <Button type="submit">
                        Увійти
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default LoginPage;