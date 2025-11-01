import React from 'react';
// 1. Використовуємо 'User'
import type { User } from '../types';
import Button from './ui/Button';

interface WinnersProps {
    winners: User[]; // 2. Тип 'User'
    onSelectWinner: () => void;
    onRemoveWinner: (id: number) => void; // 3. ID тепер 'number'
    isNewWinnerDisabled: boolean;
}

const WinnersBlock: React.FC<WinnersProps> = ({
                                                  winners,
                                                  onSelectWinner,
                                                  onRemoveWinner,
                                                  isNewWinnerDisabled
                                              }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-4 flex-wrap">
                    <h2 className="text-xl font-bold text-gray-800">Winners:</h2>
                    {winners.length === 0 && <span className="text-gray-500">No winners selected</span>}
                    {winners.map(winner => (
                        <span
                            key={winner.id}
                            className="flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full"
                        >
                          {/* 4. Використовуємо 'name' */}
                            {winner.name}
                            <button
                                onClick={() => onRemoveWinner(winner.id)}
                                className="ml-2 text-blue-600 hover:text-blue-800 font-bold"
                            >
                            &times;
                          </button>
                        </span>
                    ))}
                </div>

                <Button onClick={onSelectWinner} disabled={isNewWinnerDisabled}>
                    New winner
                </Button>
            </div>
        </div>
    );
};

export default WinnersBlock;