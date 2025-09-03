import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import DateSelector from './DateSelector';
import TimeSelector from './TimeSelector';

interface Props {
  availableTimeSlots: Record<string, boolean>;
  onSelect: (date: Date, time: string) => void;
}

const DoctorAppointmentSection: React.FC<Props> = ({ availableTimeSlots, onSelect }) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [currentWeek, setCurrentWeek] = useState(0);

  const generateDates = (weekOffset = 0): Date[] => {
    const dates: Date[] = [];
    const today = new Date();
    today.setDate(today.getDate() + weekOffset * 7);

    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(today.setDate(diff));

    for (let i = 0; i < 7; i++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      dates.push(date);
    }

    return dates;
  };

  const dates = generateDates(currentWeek);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time: string) => {
    if (selectedDate) {
      setSelectedTime(time);
      onSelect(selectedDate, time);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mt-8">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <Clock className="mr-2" /> Agendar cita
      </h2>

      <div className="flex items-center justify-between mb-4">
        <button onClick={() => setCurrentWeek((prev) => prev - 1)}>
          <ChevronLeft />
        </button>
        <DateSelector
          dates={dates}
          selectedDate={selectedDate}
          onSelect={handleDateSelect}
        />
        <button onClick={() => setCurrentWeek((prev) => prev + 1)}>
          <ChevronRight />
        </button>
      </div>

      <TimeSelector
        availableTimeSlots={availableTimeSlots}
        selectedTime={selectedTime}
        onSelect={handleTimeSelect}
      />
    </div>
  );
};

export default DoctorAppointmentSection;
