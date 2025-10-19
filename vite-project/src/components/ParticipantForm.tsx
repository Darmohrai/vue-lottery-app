// src/components/ParticipantForm.tsx
import React, { useState } from 'react';
import type { FormErrors, Participant } from '../types';

interface FormProps {
    onAddParticipant: (participant: Omit<Participant, 'id'>) => void;
}

// Регулярні вирази для валідації
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?3?8?(0\d{9})$/; // Простий приклад для +380.../0...

const ParticipantForm: React.FC<FormProps> = ({ onAddParticipant }) => {
    const [name, setName] = useState('');
    const [dob, setDob] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});
    const [wasValidated, setWasValidated] = useState(false);

    const validate = (): boolean => {
        const newErrors: FormErrors = {};

        if (!name.trim()) newErrors.name = "Ім'я є обов'язковим";
        if (!email.trim()) {
            newErrors.email = "Email є обов'язковим";
        } else if (!EMAIL_REGEX.test(email)) {
            newErrors.email = 'Введіть коректний email';
        }

        if (!phone.trim()) {
            newErrors.phone = "Телефон є обов'язковим";
        } else if (!PHONE_REGEX.test(phone)) {
            newErrors.phone = 'Введіть коректний телефон (напр. 0991234567)';
        }

        if (!dob) {
            newErrors.dob = "Дата народження є обов'язковою";
        } else if (new Date(dob) > new Date()) {
            newErrors.dob = 'Дата народження не може бути у майбутньому';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const clearForm = () => {
        setName('');
        setDob('');
        setEmail('');
        setPhone('');
        setErrors({});
        setWasValidated(false); // Важливо: скидаємо валідацію
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setWasValidated(true);

        const isValid = validate();

        if (isValid) {
            onAddParticipant({ name, dob, email, phone });
            clearForm();
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">REGISTER FORM</h2>
            <p className="text-gray-600 mb-6">Please fill in all the fields.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Поле Name */}
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                        type="text" id="name" value={name}
                        onChange={e => setName(e.target.value)}
                        onBlur={wasValidated ? validate : undefined}
                        className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                {/* Поле Date of Birth */}
                <div>
                    <label htmlFor="dob" className="block text-sm font-medium text-gray-700">Date of Birth</label>
                    <input
                        type="date" id="dob" value={dob}
                        onChange={e => setDob(e.target.value)}
                        onBlur={wasValidated ? validate : undefined}
                        className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm ${errors.dob ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.dob && <p className="mt-1 text-sm text-red-600">{errors.dob}</p>}
                </div>

                {/* Поле Email */}
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                        type="email" id="email" value={email}
                        onChange={e => setEmail(e.target.value)}
                        onBlur={wasValidated ? validate : undefined}
                        className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>

                {/* Поле Phone number */}
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone number</label>
                    <input
                        type="tel" id="phone" value={phone}
                        onChange={e => setPhone(e.target.value)}
                        onBlur={wasValidated ? validate : undefined}
                        className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </div>
            </div>

            {/* Кнопка Save */}
            <div className="flex justify-end mt-8">
                <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700"
                >
                    Save
                </button>
            </div>
            <hr className="my-8 border-gray-300" />
        </form>
    );
};

export default ParticipantForm;