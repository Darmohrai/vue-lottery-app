import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import type { User, UserFormData, CreateUserDto, UpdateUserDto } from '../types';
import Button from './ui/Button';
import Input from './ui/Input';

const participantSchema = yup.object().shape({
    name: yup.string().required("Ім'я є обов'язковим"),
    email: yup.string().email('Введіть коректний email').required("Email є обов'язковим"),
    password: yup.string()
        .when('$isEditMode', {
            is: true,
            then: (schema) => schema.optional(),
            otherwise: (schema) => schema.required("Пароль є обов'язковим при створенні")
                .min(4, "Пароль має бути не менше 4 символів"),
        }),
    avatar: yup.string().url('Має бути коректним URL').required("URL аватара є обов'язковим"),
});

interface FormProps {
    // 1. Прибираємо 'participants' з props. Він більше не потрібен.
    onAddParticipant?: (data: CreateUserDto) => void;
    existingParticipant?: User | null;
    onUpdateParticipant?: (data: UpdateUserDto) => void;
    // Додаємо новий prop для відображення помилок з API
    apiError?: string | null;
}

const ParticipantForm: React.FC<FormProps> = ({
                                                  onAddParticipant,
                                                  existingParticipant,
                                                  onUpdateParticipant,
                                                  apiError // 2. Отримуємо 'apiError'
                                              }) => {
    const isEditMode = !!existingParticipant;

    const { register, handleSubmit, formState: { errors }, reset } = useForm<
        UserFormData,
        { isEditMode: boolean }
    >({
        resolver: yupResolver(participantSchema),
        context: { isEditMode: isEditMode }
    });

    useEffect(() => {
        if (existingParticipant) {
            reset({
                name: existingParticipant.name,
                email: existingParticipant.email,
                password: '',
                avatar: existingParticipant.avatar,
            });
        } else {
            reset({
                name: '',
                email: '',
                password: '',
                avatar: '',
            });
        }
    }, [existingParticipant, reset]);

    const onSubmit = (data: UserFormData) => {
        // 3. ПРИБИРАЄМО 'isDuplicate' check.
        // Сервер сам перевірить дублікат.

        if (isEditMode && onUpdateParticipant) {
            const updateData: UpdateUserDto = {
                name: data.name,
                avatar: data.avatar,
            };
            onUpdateParticipant(updateData);

        } else if (onAddParticipant) {
            onAddParticipant(data as CreateUserDto);
            // 'reset()' тепер викликається батьківським компонентом (RegistrationPage)
            // у випадку успіху
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mb-8">
            {!isEditMode && (
                <>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">REGISTER FORM</h2>
                    <p className="text-gray-600 mb-6">Please fill in all the fields.</p>
                </>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                    label="Ім'я (Name)"
                    id="name"
                    type="text"
                    {...register('name')}
                    error={errors.name?.message}
                />
                <Input
                    label="Email"
                    id="email"
                    type="email"
                    {...register('email')}
                    disabled={isEditMode}
                    error={errors.email?.message}
                />
                <Input
                    label="URL Аватара (Avatar URL)"
                    id="avatar"
                    type="text"
                    {...register('avatar')}
                    error={errors.avatar?.message}
                />
                {!isEditMode && (
                    <Input
                        label="Пароль (Password)"
                        id="password"
                        type="password"
                        {...register('password')}
                        error={errors.password?.message}
                    />
                )}
            </div>

            {/* 4. Відображаємо помилку API (наприклад, "Email already exists") */}
            {apiError && (
                <p className="mt-4 text-center text-red-600">{apiError}</p>
            )}

            <div className="flex justify-end mt-8">
                <Button type="submit">
                    {isEditMode ? 'Оновити дані' : 'Register'}
                </Button>
            </div>

            {!isEditMode && <hr className="my-8 border-gray-300" />}
        </form>
    );
};

export default ParticipantForm;