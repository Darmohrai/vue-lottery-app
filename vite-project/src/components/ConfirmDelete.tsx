import React from 'react';
// 1. Використовуємо 'User'
import type { User } from '../types';
import Button from './ui/Button';

interface ConfirmDeleteProps {
    participant: User | null; // 2. Тип 'User'
    onConfirm: () => void;
    onCancel: () => void;
}

const ConfirmDelete: React.FC<ConfirmDeleteProps> = ({ participant, onConfirm, onCancel }) => {
    if (!participant) return null;

    return (
        <div>
            <p className="text-gray-700 mb-6">
                Ви дійсно бажаєте видалити учасника
                {/* 3. Використовуємо 'name' */}
                <strong className="mx-1">{participant.name}</strong>
                (<span className="text-gray-500">{participant.email}</span>)?
            </p>
            <div className="flex justify-end gap-4">
                <Button variant="ghost" onClick={onCancel}>
                    Ні
                </Button>
                <Button variant="danger" onClick={onConfirm}>
                    Так, видалити
                </Button>
            </div>
        </div>
    );
};

export default ConfirmDelete;