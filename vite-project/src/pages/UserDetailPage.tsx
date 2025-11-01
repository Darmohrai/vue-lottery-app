import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { UserRepository } from '../repositories/UserRepository';
import type { User } from '../types';

const UserDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();

    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;

        async function fetchUser() {
            setIsLoading(true);
            setError(null);
            try {
                const response = await UserRepository.getById(id);
                setUser(response.data);
            } catch (err) {
                console.error('Failed to fetch user:', err);
                setError('Не вдалося завантажити дані користувача.');
            } finally {
                setIsLoading(false);
            }
        }

        fetchUser();
    }, [id]);

    if (isLoading) {
        return <p className="text-center text-gray-500">Завантаження профілю...</p>;
    }
    if (error) {
        return <p className="text-center text-red-500">{error}</p>;
    }
    if (!user) {
        return <p className="text-center text-gray-500">Користувача не знайдено.</p>;
    }

    return (
        <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
            <div className="flex items-center gap-6">
                <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-24 w-24 rounded-full object-cover border-4 border-gray-200"
                    //
                    // --- ОСЬ ВИПРАВЛЕННЯ ---
                    //
                    onError={(e) => (e.currentTarget.src = 'https://placehold.co/96')}
                />
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        {user.name}
                    </h1>
                    <p className="text-lg text-gray-500 capitalize">{user.role}</p>
                </div>
            </div>

            <div className="mt-6 border-t pt-6 space-y-3">
                <p className="text-lg"><strong>Email:</strong> {user.email}</p>
            </div>

            <div className="mt-8 border-t pt-6">
                <Link
                    to="/lottery"
                    className="text-blue-600 hover:underline"
                >
                    ← Повернутися до списку учасників
                </Link>
            </div>
        </div>
    );
};

export default UserDetailPage;