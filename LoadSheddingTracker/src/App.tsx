import { useState } from 'react';
import { Calendar, MapPin, Power, TrendingUp } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ScheduleCalendar from './components/ScheduleCalendar';
import AreaManagement from './components/AreaManagement';
import Analytics from './components/analytics';
import { LoadSheddingProvider } from './context/LoadSheddingContext';

function App() {
    const [activeTab, setActiveTab] = useState('dashboard');

    const tabs = [
        { id: 'dashboard', label: 'Dashboard', icon: Power },
        { id: 'schedule', label: 'Schedule', icon: Calendar },
        { id: 'areas', label: 'Areas', icon: MapPin },
        { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    ];

    return (
        <LoadSheddingProvider>
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <header className="bg-white shadow-sm border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between gap-3 py-4">
                            <div className="flex items-center space-x-3">
                                <div className="bg-blue-600 p-2 rounded-lg">
                                    <Power className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold text-gray-900">Load Shedding Tracker</h1>
                                    <p className="text-sm text-gray-500">South African outage planning prototype</p>
                                </div>
                            </div>
                            <p className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                                Sample data
                            </p>
                        </div>
                    </div>
                </header>

                {/* Navigation */}
                <nav aria-label="Tracker views" className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex gap-4 overflow-x-auto sm:gap-8">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        aria-pressed={activeTab === tab.id}
                                        className={`flex shrink-0 items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === tab.id
                                                ? 'border-blue-500 text-blue-600'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                            }`}
                                    >
                                        <Icon className="w-4 h-4" />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {activeTab === 'dashboard' && <Dashboard />}
                    {activeTab === 'schedule' && <ScheduleCalendar />}
                    {activeTab === 'areas' && <AreaManagement />}
                    {activeTab === 'analytics' && <Analytics />}
                </main>
            </div>
        </LoadSheddingProvider>
    );
}

export default App;