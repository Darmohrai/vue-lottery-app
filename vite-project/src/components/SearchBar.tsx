import React from 'react';
import Input from './ui/Input';

interface SearchBarProps {
    searchTerm: string;
    onSearch: (term: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearch }) => {
    return (
        <div className="my-4">
            <Input
                label="Пошук за іменем"
                id="search"
                type="text"
                placeholder="Введіть ім'я для пошуку..."
                value={searchTerm}
                onChange={e => onSearch(e.target.value)}
            />
        </div>
    );
};

export default SearchBar;