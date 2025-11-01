import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const AppNavigation: React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('jwt_token'));
    const navigate = useNavigate();

    useEffect(() => {
        const handleStorageChange = () => {
            setIsLoggedIn(!!localStorage.getItem('jwt_token'));
        };
        window.addEventListener('storage', handleStorageChange);
        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('jwt_token');
        setIsLoggedIn(false);
        window.dispatchEvent(new Event('storage'));
        navigate('/login');
    };

    const getLinkClass = ({ isActive }: { isActive: boolean }) =>
        `px-4 py-2 rounded-md text-sm font-medium ${
            isActive
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
        }`;

    return (
        <nav className="flex gap-4 p-4 bg-white shadow-md rounded-lg mb-6 justify-center items-center">
            {/* Ці посилання видно завжди */}
            <NavLink to="/" className={getLinkClass}>Home</NavLink>
            <NavLink to="/about" className={getLinkClass}>About</NavLink>

            {/* Це посилання видно ТІЛЬКИ авторизованим */}
            {isLoggedIn && (
                <NavLink to="/lottery" className={getLinkClass}>Lottery</NavLink>
            )}

            <div className="ml-auto flex gap-2">
                {isLoggedIn ? (
                    // Якщо авторизований - показуємо Logout
                    <button onClick={handleLogout} className={getLinkClass({ isActive: false })}>
                        Logout
                    </button>
                ) : (
                    // Якщо ні - показуємо Login та Register
                    <>
                        <NavLink to="/login" className={getLinkClass}>Login</NavLink>
                        <NavLink to="/register" className={getLinkClass}>Register</NavLink>
                    </>
                )}
            </div>
        </nav>
    );
};

export default AppNavigation;