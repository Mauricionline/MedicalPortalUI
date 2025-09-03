import React from 'react';

interface Props {
  availableTimeSlots: Record<string, boolean>;
  selectedTime: string | null;
  onSelect: (time: string) => void;
}

const TimeSelector: React.FC<Props> = ({ availableTimeSlots, selectedTime, onSelect }) => {
  return (
    <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
      {Object.entries(availableTimeSlots).map(([time, isAvailable]) => (
        <button
          key={time}
          disabled={!isAvailable}
          onClick={() => onSelect(time)}
          className={`
            px-3 py-2 rounded-md text-sm 
            ${!isAvailable ? 'bg-gray-100 text-gray-400 cursor-not-allowed' :
              selectedTime === time ? 'bg-blue-600 text-white' :
              'bg-gray-100 text-gray-700 hover:bg-blue-100'}
          `}
        >
          {time}
        </button>
      ))}
    </div>
  );
};

export default TimeSelector;
