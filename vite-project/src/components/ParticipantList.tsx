import React from 'react';
import type { Participant, SortConfig } from '../types';
import Button from './ui/Button';

interface ListProps {
    participants: Participant[];
    sortConfig: SortConfig;
    onSort: (config: SortConfig) => void;
    onEdit: (participant: Participant) => void;
    onDelete: (participant: Participant) => void;
}

const SortIcon: React.FC<{ direction: 'asc' | 'desc' | 'none' }> = ({ direction }) => {
    if (direction === 'none') return <span className="text-gray-400">↕</span>;
    if (direction === 'asc') return <span className="text-blue-500">↑</span>;
    return <span className="text-blue-500">↓</span>;
};

const ParticipantList: React.FC<ListProps> = ({
                                                  participants,
                                                  sortConfig,
                                                  onSort,
                                                  onEdit,
                                                  onDelete
                                              }) => {

    const requestSort = (key: keyof Participant) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        onSort({ key, direction });
    };

    const getSortDirection = (key: keyof Participant) => {
        return sortConfig.key === key ? sortConfig.direction : 'none';
    };

    return (
        <div className="overflow-x-auto shadow-md rounded-lg">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                    <th scope="col" className="px-6 py-3">#</th>
                    <th scope="col" className="px-6 py-3">
                        <button onClick={() => requestSort('name')} className="flex items-center gap-1">
                            Name <SortIcon direction={getSortDirection('name')} />
                        </button>
                    </th>
                    <th scope="col" className="px-6 py-3">
                        <button onClick={() => requestSort('dob')} className="flex items-center gap-1">
                            Date of Birth <SortIcon direction={getSortDirection('dob')} />
                        </button>
                    </th>
                    <th scope="col" className="px-6 py-3">Email</th>
                    <th scope="col" className="px-6 py-3">Phone number</th>
                    <th scope="col" className="px-6 py-3">Actions</th>
                </tr>
                </thead>
                <tbody>
                {participants.length === 0 ? (
                    <tr className="bg-white border-b">
                        <td colSpan={6} className="px-6 py-4 text-center text-gray-400">
                            Список учасників порожній
                        </td>
                    </tr>
                ) : (
                    participants.map((p, index) => (
                        <tr key={p.id} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">{index + 1}</td>
                            <td className="px-6 py-4">{p.name}</td>
                            <td className="px-6 py-4">{p.dob}</td>
                            <td className="px-6 py-4">{p.email}</td>
                            <td className="px-6 py-4">{p.phone}</td>
                            <td className="px-6 py-4 flex gap-2">
                                <Button onClick={() => onEdit(p)} variant="ghost" className="px-2 py-1">
                                    ✏️
                                </Button>
                                <Button onClick={() => onDelete(p)} variant="ghost" className="px-2 py-1">
                                    🗑️
                                </Button>
                            </td>
                        </tr>
                    ))
                )}
                </tbody>
            </table>
        </div>
    );
};

export default ParticipantList;