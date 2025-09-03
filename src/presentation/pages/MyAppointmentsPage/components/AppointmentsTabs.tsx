type Props = {
    activeTab: 'upcoming' | 'past';
    onTabChange: (tab: 'upcoming' | 'past') => void;
  };
  
  const AppointmentsTabs = ({ activeTab, onTabChange }: Props) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
      <div className="border-b">
        <nav className="flex">
          {['upcoming', 'past'].map(tab => (
            <button
              key={tab}
              className={`px-6 py-4 font-medium ${activeTab === tab
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-blue-600'
                }`}
              onClick={() => onTabChange(tab as 'upcoming' | 'past')}
            >
              {tab === 'upcoming' ? 'Próximas citas' : 'Historial de citas'}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
  
  export default AppointmentsTabs;
  