// src/components/ParticipantList.tsx
import React from 'react';
import type { Participant } from '../types';

interface ListProps {
    participants: Participant[];
}

const ParticipantList: React.FC<ListProps> = ({ participants }) => {
    return (
        <div className="overflow-x-auto shadow-md rounded-lg">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                    <th scope="col" className="px-6 py-3">#</th>
                    <th scope="col" className="px-6 py-3">Name</th>
                    <th scope="col" className="px-6 py-3">Date of Birth</th>
                    <th scope="col" className="px-6 py-3">Email</th>
                    <th scope="col" className="px-6 py-3">Phone number</th>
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
                    participants.map((p, index) => (
                        <tr key={p.id} className="bg-white border-b hover:bg-gray-50">
                            <th scope="row" className="px-6 py-4 font-medium text-gray-900">
                                {index + 1}
                            </th>
                            <td className="px-6 py-4">{p.name}</td>
                            <td className="px-6 py-4">{p.dob}</td>
                            <td className="px-6 py-4">{p.email}</td>
                            <td className="px-6 py-4">{p.phone}</td>
                        </tr>
                    ))
                )}
                </tbody>
            </table>
        </div>
    );
};

export default ParticipantList;