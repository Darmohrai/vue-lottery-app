import React, { useState, useEffect } from 'react';
import type { FormErrors, Participant } from '../types';
import Button from './ui/Button';
import Input from './ui/Input';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?3?8?(0\d{9})$/;

interface FormProps {
    participants: Participant[];
    onAddParticipant?: (participant: Omit<Participant, 'id'>) => void;

    existingParticipant?: Participant | null;
    onUpdateParticipant?: (participant: Participant) => void;
}

const ParticipantForm: React.FC<FormProps> = ({
                                                  participants,
                                                  onAddParticipant,
                                                  existingParticipant,
                                                  onUpdateParticipant
                                              }) => {
    const [formData, setFormData] = useState({ name: '', dob: '', email: '', phone: '' });
    const [errors, setErrors] = useState<FormErrors>({});

    const isEditMode = !!existingParticipant;

    useEffect(() => {
        if (existingParticipant) {
            setFormData({
                name: existingParticipant.name,
                dob: existingParticipant.dob,
                email: existingParticipant.email,
                phone: existingParticipant.phone,
            });
            setErrors({});
        }
    }, [existingParticipant]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const validate = (): boolean => {
        const newErrors: FormErrors = {};
        const { name, dob, email, phone } = formData;

        if (!name.trim()) newErrors.name = "Ім'я є обов'язковим";
        if (!email.trim()) {
            newErrors.email = "Email є обов'язковим";
        } else if (!EMAIL_REGEX.test(email)) {
            newErrors.email = 'Введіть коректний email';
        } else {
            const isDuplicate = participants.some(p =>
                p.email === email && p.id !== existingParticipant?.id
            );
            if (isDuplicate) newErrors.email = 'Цей email вже використовується';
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
        setFormData({ name: '', dob: '', email: '', phone: '' });
        setErrors({});
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        if (isEditMode && onUpdateParticipant) {
            onUpdateParticipant({ ...existingParticipant, ...formData });
        } else if (onAddParticipant) {
            onAddParticipant(formData);
            clearForm();
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="mb-8">
            {!isEditMode && (
                <>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">REGISTER FORM</h2>
                    <p className="text-gray-600 mb-6">Please fill in all the fields.</p>
                </>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label="Name" id="name" type="text"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                />
                <Input
                    label="Date of Birth" id="dob" type="date"
                    value={formData.dob}
                    onChange={handleChange}
                    error={errors.dob}
                />
                <Input
                    label="Email" id="email" type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                />
                <Input
                    label="Phone number" id="phone" type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    error={errors.phone}
                />
            </div>

            <div className="flex justify-end mt-8">
                <Button type="submit">
                    {isEditMode ? 'Оновити дані' : 'Save'}
                </Button>
            </div>

            {!isEditMode && <hr className="my-8 border-gray-300" />}
        </form>
    );
};

export default ParticipantForm;