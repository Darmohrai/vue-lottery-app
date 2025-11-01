import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
    return (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Welcome to the Lottery App!
            </h2>
            <p className="text-gray-600 mb-6">
                This is the main page. You can manage participants in the lottery section.
            </p>
            <Link
                to="/lottery"
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md shadow hover:bg-blue-700"
            >
                Go to Lottery
            </Link>
        </div>
    );
};

export default HomePage;