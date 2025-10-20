import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

const Input: React.FC<InputProps> = ({
                                         label,
                                         id,
                                         error,
                                         className = '',
                                         ...props
                                     }) => {
    const inputId = id || label.toLowerCase().replace(/\s/g, '-');
    const errorClass = error ? 'border-red-500' : 'border-gray-300';

    return (
        <div className={`w-full ${className}`}>
            <label htmlFor={inputId} className="block text-sm font-medium text-gray-700">
                {label}
            </label>
            <input
                id={inputId}
                className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${errorClass}`}
                {...props}
            />
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
};

export default Input;