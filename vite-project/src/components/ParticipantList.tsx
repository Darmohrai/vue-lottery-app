import React from 'react';
import type { User, SortConfig } from '../types';
import Button from './ui/Button';
import { Link } from 'react-router-dom';

interface ListProps {
    participants: User[];
    sortConfig: SortConfig;
    onSort: (config: SortConfig) => void;
    onEdit: (participant: User) => void;
    onDelete: (participant: User) => void;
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

    const requestSort = (key: keyof User) => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        onSort({ key, direction });
    };

    const getSortDirection = (key: keyof User) => {
        return sortConfig.key === key ? sortConfig.direction : 'none';
    };

    return (
        <div className="overflow-x-auto shadow-md rounded-lg">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                    <th scope="col" className="px-6 py-3">Avatar</th>
                    <th scope="col" className="px-6 py-3">
                        <button onClick={() => requestSort('name')} className="flex items-center gap-1">
                            Ім'я (Name) <SortIcon direction={getSortDirection('name')} />
                        </button>
                    </th>
                    <th scope="col" className="px-6 py-3">
                        <button onClick={() => requestSort('email')} className="flex items-center gap-1">
                            Email <SortIcon direction={getSortDirection('email')} />
                        </button>
                    </th>
                    <th scope="col" className="px-6 py-3">
                        <button onClick={() => requestSort('role')} className="flex items-center gap-1">
                            Роль (Role) <SortIcon direction={getSortDirection('role')} />
                        </button>
                    </th>
                    <th scope="col" className="px-6 py-3">Actions</th>
                </tr>
                </thead>
                <tbody>
                {participants.length === 0 ? (
                    <tr className="bg-white border-b">
                        <td colSpan={5} className="px-6 py-4 text-center text-gray-400">
                            Список учасників порожній
                        </td>
                    </tr>
                ) : (
                    participants.map((p) => (
                        <tr key={p.id} className="bg-white border-b hover:bg-gray-50">

                            <td className="px-6 py-4">
                                <img
                                    src={p.avatar}
                                    alt={p.name}
                                    className="h-10 w-10 rounded-full object-cover"
                                    //
                                    // --- ОСЬ ВИПРАВЛЕННЯ ---
                                    //
                                    onError={(e) => (e.currentTarget.src = 'https://placehold.co/40')}
                                />
                            </td>
                            <td className="px-6 py-4 font-medium text-gray-900">{p.name}</td>
                            <td className="px-6 py-4">{p.email}</td>
                            <td className="px-6 py-4 capitalize">{p.role}</td>

                            <td className="px-6 py-4 flex gap-1">
                                <Link
                                    to={`/users/${p.id}`}
                                    className="px-2 py-1 text-gray-700 hover:bg-gray-100 rounded-md"
                                    title="View Details"
                                >
                                    👁️
                                </Link>
                                <Button onClick={() => onEdit(p)} variant="ghost" className="px-2 py-1" title="Edit">
                                    ✏️
                                </Button>
                                <Button onClick={() => onDelete(p)} variant="ghost" className="px-2 py-1" title="Delete">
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