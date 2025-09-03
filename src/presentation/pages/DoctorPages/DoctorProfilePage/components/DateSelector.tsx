import React from 'react';

interface Props {
    dates: Date[];
    selectedDate: Date | null;
    onSelect: (date: Date) => void;
}

const DateSelector: React.FC<Props> = ({ dates, selectedDate, onSelect }) => {
    const isToday = (date: Date): boolean => {
        const today = new Date();
        return (
            date.getDate() === today.getDate() &&
            date.getMonth() === today.getMonth() &&
            date.getFullYear() === today.getFullYear()
        );
    };

    const formatDate = (date: Date): string =>
        date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });

    const getDayName = (date: Date): string =>
        date.toLocaleDateString('es-ES', { weekday: 'short' });

    return (
        <div className="flex gap-2">
            {dates.map((date, idx) => {
                const isSelected = selectedDate?.toDateString() === date.toDateString();
                return (
                    <button
                        key={idx}
                        onClick={() => onSelect(date)}
                        className={`flex flex-col items-center px-3 py-2 rounded-lg border 
              ${isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'} 
              ${isToday(date) && !isSelected ? 'border-blue-600' : 'border-transparent'}
              hover:bg-blue-100`}
                    >
                        <span className="text-sm font-medium capitalize">{getDayName(date)}</span>
                        <span className="text-sm">{formatDate(date)}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default DateSelector;
