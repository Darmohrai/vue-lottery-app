import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute: React.FC = () => {
    const token = localStorage.getItem('jwt_token');

    if (!token) {
        // Якщо токена немає, перенаправляємо на сторінку логіну
        // 'replace' означає, що ми замінюємо поточну історію,
        // щоб користувач не міг натиснути "Назад" і потрапити на захищену сторінку
        return <Navigate to="/login" replace />;
    }

    // Якщо токен є, показуємо дочірній компонент (наприклад, LotteryPage)
    return <Outlet />;
};

export default ProtectedRoute;