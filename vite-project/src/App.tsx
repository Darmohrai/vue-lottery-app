// src/App.tsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Компоненти Layout
import AppHeader from './components/AppHeader';
import AppNavigation from './components/AppNavigation';

// 1. Імпортуємо нові компоненти
import ProtectedRoute from './components/ProtectedRoute';
import RegistrationPage from './pages/RegistrationPage';

// Наші сторінки
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import LotteryPage from './pages/LotteryPage';
import UserDetailPage from './pages/UserDetailPage';

function App() {
    return (
        <div className="container mx-auto p-8 max-w-4xl bg-gray-100 min-h-screen">
            <AppHeader />
            <AppNavigation />

            <main>
                <Routes>
                    {/* --- Публічні маршрути --- */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegistrationPage />} /> {/* <-- Новий маршрут */}

                    {/* --- Захищені маршрути --- */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/lottery" element={<LotteryPage />} />
                        <Route path="/users/:id" element={<UserDetailPage />} />
                    </Route>

                    <Route path="*" element={<h2>Page Not Found</h2>} />
                </Routes>
            </main>
        </div>
    );
}

export default App;