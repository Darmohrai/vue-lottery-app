// src/App.tsx
import { useState, useEffect } from 'react'; // <-- Додано useEffect
import type { Participant } from './types';
import ParticipantForm from './components/ParticipantForm';
import ParticipantList from './components/ParticipantList';
import WinnersBlock from './components/WinnersBlock';
import React from 'react';

// Допоміжна функція для завантаження даних з localStorage
function loadFromStorage<T>(key: string): T[] {
    const stored = localStorage.getItem(key);
    try {
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        console.error("Failed to parse localStorage key:", key, e);
        return [];
    }
}

function App() {
    // === СТАН (STATE) ===
    // Завантажуємо дані з localStorage при першому рендері
    const [participants, setParticipants] = useState<Participant[]>(() =>
        loadFromStorage<Participant>('lottery_participants')
    );
    const [winners, setWinners] = useState<Participant[]>(() =>
        loadFromStorage<Participant>('lottery_winners')
    );

    // === SIDE EFFECTS (Збереження в localStorage) ===
    // Цей ефект спрацьовує, коли `participants` змінюється
    useEffect(() => {
        localStorage.setItem('lottery_participants', JSON.stringify(participants));
    }, [participants]);

    // Цей ефект спрацьовує, коли `winners` змінюється
    useEffect(() => {
        localStorage.setItem('lottery_winners', JSON.stringify(winners));
    }, [winners]);

    // === ФУНКЦІЇ-ОБРОБНИКИ ===
    const addParticipant = (newParticipantData: Omit<Participant, 'id'>) => {
        const newParticipant = { ...newParticipantData, id: crypto.randomUUID() };
        setParticipants(currentList => [...currentList, newParticipant]);
    };

    const selectNewWinner = () => {
        const availableParticipants = participants.filter(p =>
            !winners.find(w => w.id === p.id)
        );

        if (availableParticipants.length === 0) return;

        const randomIndex = Math.floor(Math.random() * availableParticipants.length);
        const newWinner = availableParticipants[randomIndex];

        setWinners(currentList => [...currentList, newWinner]);
    };

    const removeWinner = (id: string) => {
        setWinners(currentList => currentList.filter(w => w.id !== id));
    };

    // === ПОХІДНИЙ СТАН (Derived State) ===
    // Кнопка неактивна, якщо переможців 3 АБО якщо учасників 0
    const isNewWinnerDisabled = winners.length >= 3 || participants.length === 0;

    // === РОЗМІТКА (JSX) ===
    return (
        <div className="container mx-auto p-8 max-w-4xl bg-gray-100 min-h-screen">
            <WinnersBlock
                winners={winners}
                onSelectWinner={selectNewWinner}
                onRemoveWinner={removeWinner}
                isNewWinnerDisabled={isNewWinnerDisabled}
            />
            <div className="bg-white p-8 rounded-lg shadow-md mt-6">
                <ParticipantForm onAddParticipant={addParticipant} />
                <ParticipantList participants={participants} />
            </div>
        </div>
    );
}

export default App;