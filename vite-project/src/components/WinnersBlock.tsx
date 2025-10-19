// src/components/WinnersBlock.tsx
import React from 'react';
import type {Participant} from '../types';

interface WinnersProps {
    winners: Participant[];
    onSelectWinner: () => void;
    onRemoveWinner: (id: string) => void;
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

                <button
                    onClick={onSelectWinner}
                    disabled={isNewWinnerDisabled}
                    className="px-5 py-2 bg-blue-600 text-white rounded-md shadow
                     hover:bg-blue-700
                     disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    New winner
                </button>
            </div>
        </div>
    );
};

export default WinnersBlock;