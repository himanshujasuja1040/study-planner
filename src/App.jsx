import { useEffect, useState } from 'react';
import DailyPlanner from './component/DailyPlanner';
import WeeklyPlanner from './component/WeeklyPlanner';

function App() {
  const [activeView, setActiveView] = useState('daily');
    useEffect(() => {
    document.title = "Study Planner"; // Set default title on load
  }, []);

  return (
    <div className="App">
      {/* Navigation Buttons */}
      <div className="flex justify-center mb-1 bg-gray-100 p-4 rounded-lg shadow-sm">
        <div className="flex bg-white rounded-lg shadow-sm overflow-hidden">
          <button
            onClick={() => setActiveView('daily')}
            className={`px-3 py-3 font-medium transition-all duration-200 ${
              activeView === 'daily'
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-blue-500'
            }`}
          >
            Daily Planner
          </button>
          <button
            onClick={() => setActiveView('weekly')}
            className={`px-6 py-3 font-medium transition-all duration-200 ${
              activeView === 'weekly'
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-blue-500'
            }`}
          >
            Weekly Planner
          </button>
        </div>
      </div>

      {/* Conditional Rendering */}
      <div className="transition-all duration-300 ease-in-out">
        {activeView === 'daily' ? <DailyPlanner /> : <WeeklyPlanner />}
      </div>
    </div>
  );
}

export default App;
