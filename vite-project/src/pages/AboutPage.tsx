import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
                About This Project
            </h2>
            <p className="text-gray-600 mb-4">
                This application is a lab assignment demonstrating React concepts including:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>React Router DOM for routing</li>
                <li>React Hook Form + Yup for validation</li>
                <li>Repository Pattern for API abstraction</li>
                <li>Axios for HTTP requests</li>
                <li>TailwindCSS for styling</li>
                <li>TypeScript for type safety</li>
            </ul>
        </div>
    );
};

export default AboutPage;