import { useState, useEffect, useMemo } from 'react';
import type { Participant, SortConfig } from './types';
import ParticipantForm from './components/ParticipantForm';
import ParticipantList from './components/ParticipantList';
import WinnersBlock from './components/WinnersBlock';
import SearchBar from './components/SearchBar';
import Modal from './components/ui/Modal';
import ConfirmDelete from './components/ConfirmDelete';
import React from 'react';

function loadFromStorage<T>(key: string): T[] {
    const stored = localStorage.getItem(key);
    try {
        return stored ? JSON.parse(stored) : [];
    } catch (e) { return []; }
}

function App() {
    const [participants, setParticipants] = useState<Participant[]>(() =>
        loadFromStorage<Participant>('lottery_participants')
    );
    const [winners, setWinners] = useState<Participant[]>(() =>
        loadFromStorage<Participant>('lottery_winners')
    );

    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'name', direction: 'asc' });

    const [editingParticipant, setEditingParticipant] = useState<Participant | null>(null);
    const [deletingParticipant, setDeletingParticipant] = useState<Participant | null>(null);

    useEffect(() => {
        localStorage.setItem('lottery_participants', JSON.stringify(participants));
    }, [participants]);

    useEffect(() => {
        localStorage.setItem('lottery_winners', JSON.stringify(winners));
    }, [winners]);

    const addParticipant = (newParticipantData: Omit<Participant, 'id'>) => {
        const newParticipant: Participant = {
            ...newParticipantData,
            id: crypto.randomUUID()
        } as Participant;
        setParticipants(currentList => [...currentList, newParticipant]);
    };

    const updateParticipant = (updatedParticipant: Participant) => {
        setParticipants(currentList =>
            currentList.map(p => p.id === updatedParticipant.id ? updatedParticipant : p)
        );
        setEditingParticipant(null);
    };

    const deleteParticipant = (id: string) => {
        setParticipants(currentList => currentList.filter(p => p.id !== id));
        setDeletingParticipant(null);
    };

    const selectNewWinner = () => {
        const availableParticipants = participants.filter(p => !winners.find(w => w.id === p.id));
        if (availableParticipants.length === 0) return;
        const randomIndex = Math.floor(Math.random() * availableParticipants.length);
        const newWinner = availableParticipants[randomIndex];
        setWinners(currentList => [...currentList, newWinner]);
    };

    const removeWinner = (id: string) => {
        setWinners(currentList => currentList.filter(w => w.id !== id));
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

    return (
        <div className="container mx-auto p-8 max-w-4xl bg-gray-100 min-h-screen">
            <WinnersBlock
                winners={winners}
                onSelectWinner={selectNewWinner}
                onRemoveWinner={removeWinner}
                isNewWinnerDisabled={isNewWinnerDisabled}
            />

            <div className="bg-white p-8 rounded-lg shadow-md mt-6">
                <ParticipantForm
                    participants={participants}
                    onAddParticipant={addParticipant}
                />

                <SearchBar
                    searchTerm={searchTerm}
                    onSearch={setSearchTerm}
                />

                <ParticipantList
                    participants={sortedAndFilteredParticipants}
                    sortConfig={sortConfig}
                    onSort={setSortConfig}
                    onEdit={setEditingParticipant}
                    onDelete={setDeletingParticipant}
                />
            </div>

            <Modal
                isOpen={!!editingParticipant}
                onClose={() => setEditingParticipant(null)}
                title="Редагувати дані учасника"
            >
                <ParticipantForm
                    participants={participants}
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
        </div>
    );
}

export default App;