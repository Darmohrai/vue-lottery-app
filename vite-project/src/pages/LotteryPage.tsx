import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

// 1. Прибираємо 'CreateUserDto'
import type { User, SortConfig, UpdateUserDto } from '../types';
import { UserRepository } from '../repositories/UserRepository';

// 2. Прибираємо 'ParticipantForm' звідси,
// але залишаємо його для Модального вікна
import ParticipantForm from '../components/ParticipantForm';
import ParticipantList from '../components/ParticipantList';
import WinnersBlock from '../components/WinnersBlock';
import SearchBar from '../components/SearchBar';
import Modal from '../components/ui/Modal';
import ConfirmDelete from '../components/ConfirmDelete';

function loadWinnersFromStorage(): User[] {
    const stored = localStorage.getItem('lottery_winners');
    try {
        return stored ? JSON.parse(stored) : [];
    } catch (e) { return []; }
}

function LotteryPage() {
    const [participants, setParticipants] = useState<User[]>([]);
    const [winners, setWinners] = useState<User[]>(loadWinnersFromStorage);

    const [isLoading, setIsLoading] = useState(true);
    const [apiError, setApiError] = useState<string | null>(null);
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'name', direction: 'asc' });
    const [editingParticipant, setEditingParticipant] = useState<User | null>(null);
    const [deletingParticipant, setDeletingParticipant] = useState<User | null>(null);

    useEffect(() => {
        async function fetchParticipants() {
            setIsLoading(true);
            setApiError(null);
            try {
                const response = await UserRepository.getAll();
                setParticipants(response.data);
            } catch (error: any) {
                console.error('Failed to fetch participants:', error);
                if (error.response && error.response.status === 401) {
                    setApiError('Помилка авторизації. Будь ласка, увійдіть знову.');
                    localStorage.removeItem('jwt_token');
                    window.dispatchEvent(new Event('storage'));
                    navigate('/login');
                } else {
                    setApiError('Не вдалося завантажити список учасників.');
                }
            } finally {
                setIsLoading(false);
            }
        }
        fetchParticipants();
    }, [navigate]);

    useEffect(() => {
        localStorage.setItem('lottery_winners', JSON.stringify(winners));
    }, [winners]);

    // 3. ПРИБИРАЄМО функцію 'addParticipant'

    // Функція 'updateParticipant' ЗАЛИШАЄТЬСЯ
    const updateParticipant = async (data: UpdateUserDto) => {
        if (!editingParticipant) return;

        try {
            const response = await UserRepository.update(editingParticipant.id, data);
            setParticipants(currentList =>
                currentList.map(p => p.id === response.data.id ? response.data : p)
            );
            setEditingParticipant(null);
        } catch (error) {
            console.error('Failed to update participant:', error);
            alert('Помилка при оновленні даних.');
        }
    };

    const deleteParticipant = async (id: number) => {
        try {
            await UserRepository.delete(id);
            setParticipants(currentList => currentList.filter(p => p.id !== id));
            setDeletingParticipant(null);
        } catch (error) {
            console.error('Failed to delete participant:', error);
            alert('Помилка при видаленні учасника.');
        }
    };

    // ... (вся логіка переможців, фільтрації та сортування залишається без змін) ...
    const selectNewWinner = () => {
        const availableParticipants = participants.filter(p => !winners.find(w => w.id === p.id));
        if (availableParticipants.length === 0) return;
        const randomIndex = Math.floor(Math.random() * availableParticipants.length);
        const newWinner = availableParticipants[randomIndex];
        setWinners(currentList => [...currentList, newWinner]);
    };
    const removeWinner = (id: string) => {
        setWinners(currentList => currentList.filter(w => w.id.toString() !== id.toString()));
    };
    const filteredParticipants = useMemo(() => {
        return participants.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [participants, searchTerm]);
    const sortedAndFilteredParticipants = useMemo(() => {
        const sortableList = [...filteredParticipants];
        sortableList.sort((a, b) => {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];
            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
        return sortableList;
    }, [filteredParticipants, sortConfig]);
    const isNewWinnerDisabled = winners.length >= 3 || participants.length === 0;


    // JSX (розмітка)
    return (
        <>
            <WinnersBlock
                winners={winners}
                onSelectWinner={selectNewWinner}
                onRemoveWinner={(id) => removeWinner(id.toString())}
                isNewWinnerDisabled={isNewWinnerDisabled}
            />

            <div className="bg-white p-8 rounded-lg shadow-md mt-6">
                {/* 4. ПРИБИРАЄМО 'ParticipantForm' звідси */}

                <SearchBar
                    searchTerm={searchTerm}
                    onSearch={setSearchTerm}
                />

                {isLoading ? (
                    <p className="text-center text-gray-500 py-4">Завантаження...</p>
                ) : apiError ? (
                    <p className="text-center text-red-500 py-4">{apiError}</p>
                ) : (
                    <ParticipantList
                        participants={sortedAndFilteredParticipants}
                        sortConfig={sortConfig}
                        onSort={setSortConfig}
                        onEdit={setEditingParticipant}
                        onDelete={setDeletingParticipant}
                    />
                )}
            </div>

            {/* 5. Модальне вікно для РЕДАГУВАННЯ ЗАЛИШАЄТЬСЯ */}
            <Modal
                isOpen={!!editingParticipant}
                onClose={() => setEditingParticipant(null)}
                title="Редагувати дані учасника"
            >
                <ParticipantForm
                    // 'participants' prop прибрано
                    existingParticipant={editingParticipant}
                    onUpdateParticipant={updateParticipant}
                />
            </Modal>

            <Modal
                isOpen={!!deletingParticipant}
                onClose={() => setDeletingParticipant(null)}
                title="Підтвердити видалення"
            >
                <ConfirmDelete
                    participant={deletingParticipant}
                    onConfirm={() => {
                        if (deletingParticipant) {
                            deleteParticipant(deletingParticipant.id);
                        }
                    }}
                    onCancel={() => setDeletingParticipant(null)}
                />
            </Modal>
        </>
    );
}

export default LotteryPage;