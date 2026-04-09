import React, { useState } from 'react';
import { LayoutDashboard, Route as RouteIcon, Car, History as HistoryIcon } from 'lucide-react';
import Dashboard from './components/Dashboard';
import NewTrip from './components/NewTrip';
import VehicleConfigView from './components/VehicleConfig';
import HistoryView from './components/History';
import { VehicleConfig, Trip } from './types';

type Tab = 'dashboard' | 'routes' | 'vehicle' | 'history';

export default function App() {
  const [currentTab, setCurrentTab] = useState<Tab>('dashboard');
  const [vehicleConfig, setVehicleConfig] = useState<VehicleConfig>({
    type: 'auto',
    plate: 'RJ-FK-22',
    consumption: 12.5,
    insurance: 'BCI Seguros',
    mileage: 45000,
    price: 15000000,
    maintenance: 250000,
    tires: 480000,
  });
  const [trips, setTrips] = useState<Trip[]>([]);

  const handleSaveTrip = (trip: Trip, isAddingNext?: boolean) => {
    setTrips([...trips, trip]);
    if (!isAddingNext) {
      setCurrentTab('dashboard');
    }
  };

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard trips={trips} onNewTrip={() => setCurrentTab('routes')} onViewHistory={() => setCurrentTab('history')} />;
      case 'routes':
        return <NewTrip vehicleConfig={vehicleConfig} onSave={handleSaveTrip} onCancel={() => setCurrentTab('dashboard')} />;
      case 'vehicle':
        return <VehicleConfigView config={vehicleConfig} onSave={setVehicleConfig} />;
      case 'history':
        return <HistoryView trips={trips} />;
      default:
        return <Dashboard trips={trips} onNewTrip={() => setCurrentTab('routes')} onViewHistory={() => setCurrentTab('history')} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-50 bg-slate-50/90 backdrop-blur-md flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-4">
          <h1 className="font-manrope tracking-tight font-black text-xl text-blue-900">RindeCar Check</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/15">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" 
              alt="User Profile" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full bg-slate-200 h-[1px] opacity-15"></div>
      </header>

      {/* Main Content */}
      {renderContent()}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/80 backdrop-blur-xl border-t border-slate-200/20 shadow-[0_-12px_24px_rgba(0,32,104,0.06)] rounded-t-xl">
        <button 
          onClick={() => setCurrentTab('dashboard')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 transition-all duration-300 ${
            currentTab === 'dashboard' 
              ? 'bg-blue-50 text-blue-900 rounded-xl translate-y-[-2px]' 
              : 'text-slate-400 hover:text-blue-800'
          }`}
        >
          <LayoutDashboard size={24} className={currentTab === 'dashboard' ? 'fill-current opacity-20' : ''} />
          <span className="font-manrope text-[11px] uppercase tracking-widest font-semibold mt-1">Dashboard</span>
        </button>
        
        <button 
          onClick={() => setCurrentTab('routes')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 transition-all duration-300 ${
            currentTab === 'routes' 
              ? 'bg-blue-50 text-blue-900 rounded-xl translate-y-[-2px]' 
              : 'text-slate-400 hover:text-blue-800'
          }`}
        >
          <RouteIcon size={24} className={currentTab === 'routes' ? 'fill-current opacity-20' : ''} />
          <span className="font-manrope text-[11px] uppercase tracking-widest font-semibold mt-1">Routes</span>
        </button>

        <button 
          onClick={() => setCurrentTab('vehicle')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 transition-all duration-300 ${
            currentTab === 'vehicle' 
              ? 'bg-blue-50 text-blue-900 rounded-xl translate-y-[-2px]' 
              : 'text-slate-400 hover:text-blue-800'
          }`}
        >
          <Car size={24} className={currentTab === 'vehicle' ? 'fill-current opacity-20' : ''} />
          <span className="font-manrope text-[11px] uppercase tracking-widest font-semibold mt-1">Vehicle</span>
        </button>

        <button 
          onClick={() => setCurrentTab('history')}
          className={`flex flex-col items-center justify-center px-3 py-1.5 transition-all duration-300 ${
            currentTab === 'history' 
              ? 'bg-blue-50 text-blue-900 rounded-xl translate-y-[-2px]' 
              : 'text-slate-400 hover:text-blue-800'
          }`}
        >
          <HistoryIcon size={24} className={currentTab === 'history' ? 'fill-current opacity-20' : ''} />
          <span className="font-manrope text-[11px] uppercase tracking-widest font-semibold mt-1">History</span>
        </button>
      </nav>
    </div>
  );
}
