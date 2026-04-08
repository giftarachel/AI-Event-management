import { useLocation, Navigate } from 'react-router-dom';
import { useState } from 'react';
import ScheduleView from '../components/ScheduleView';
import BudgetView from '../components/BudgetView';
import ChecklistView from '../components/ChecklistView';

export default function Dashboard() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('schedule');

  // Verify that we have the generated data from routing state
  if (!location.state || !location.state.planData) {
    return <Navigate to="/create" replace />;
  }

  const { event, plan } = location.state.planData;

  const tabs = [
    { id: 'schedule', label: 'Schedule' },
    { id: 'budget', label: 'Budget' },
    { id: 'checklists', label: 'Checklists' }
  ];

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8 p-6 glass-card border-l-4 border-l-brand-lightPurple">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Event Master Plan</h1>
        <p className="text-gray-600 italic">"{event.description}"</p>
      </div>

      <div className="flex space-x-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2.5 rounded-t-xl font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-white/70 shadow-sm border-t border-x border-white/50 text-brand-lightBlue'
                : 'text-gray-500 hover:bg-white/30'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="glass-card rounded-tl-none">
        {activeTab === 'schedule' && <ScheduleView schedule={plan.schedule} />}
        {activeTab === 'budget' && <BudgetView budget={plan.budget} />}
        {activeTab === 'checklists' && (
          <ChecklistView 
            resources={plan.resources} 
            risks={plan.risk_checklist} 
            volunteers={plan.volunteers_needed} 
          />
        )}
      </div>
    </div>
  );
}
