import React from 'react';
import { Trip } from '../types';
import { formatCurrency } from '../utils';
import { PlusCircle, TrendingDown, Fuel, Receipt, LineChart, MapPin, Target, Navigation, Layers, Route as RouteIcon } from 'lucide-react';

interface DashboardProps {
  trips: Trip[];
  onNewTrip: () => void;
  onViewHistory: () => void;
}

export default function Dashboard({ trips, onNewTrip, onViewHistory }: DashboardProps) {
  const totalExpenses = trips.reduce((sum, trip) => sum + trip.costs.total, 0);
  const totalFuel = trips.reduce((sum, trip) => sum + trip.costs.fuel, 0);
  const totalTagTolls = trips.reduce((sum, trip) => sum + trip.costs.tag + trip.costs.tolls + (trip.costs.parking || 0), 0);
  const totalDepreciation = trips.reduce((sum, trip) => sum + trip.costs.depreciation, 0);
  const totalDistance = trips.reduce((sum, trip) => sum + trip.distance, 0);

  const recentTrips = [...trips].reverse().slice(0, 3);

  return (
    <main className="max-w-7xl mx-auto px-6 pt-8 pb-32">
      {/* Hero Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-gradient-to-br from-primary to-primary-container p-8 rounded-[2rem] shadow-lg relative overflow-hidden group">
          <div className="relative z-10">
            <p className="font-label text-primary-fixed uppercase tracking-widest text-xs font-semibold mb-2">Resumen Operativo</p>
            <h2 className="font-headline text-on-primary text-4xl md:text-5xl font-extrabold mb-1">Total Gastos del Mes</h2>
            <p className="font-headline text-on-primary-container text-5xl md:text-6xl font-black mt-4">
              {formatCurrency(totalExpenses)} <span className="text-lg font-medium opacity-70">CLP</span>
            </p>
            <div className="mt-8 flex gap-4">
              <button 
                onClick={onNewTrip}
                className="bg-surface-container-lowest text-primary font-bold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-primary-fixed transition-colors ease-out duration-300 transform active:scale-95"
              >
                <PlusCircle size={20} />
                Registrar Nuevo Recorrido
              </button>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all"></div>
        </div>

        <div className="md:col-span-4 bg-tertiary-container p-8 rounded-[2rem] flex flex-col justify-between border border-white/5">
          <div>
            <RouteIcon className="text-tertiary-fixed w-10 h-10" />
            <h3 className="font-headline text-on-tertiary text-xl font-bold mt-4">Kilómetros Recorridos</h3>
            <p className="text-on-tertiary-container mt-2 text-sm">Distancia total registrada en este periodo.</p>
          </div>
          <div className="mt-4">
            <p className="text-tertiary-fixed text-4xl font-bold">{totalDistance.toFixed(1)} <span className="text-lg">km</span></p>
          </div>
        </div>
      </div>

      {/* Breakdown Section */}
      <div className="mt-12">
        <h3 className="font-headline text-on-surface text-2xl font-bold mb-6">Desglose de Costos</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container-low p-6 rounded-[2rem] border-b-4 border-secondary transition-all hover:bg-surface-container-high">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-secondary-fixed p-3 rounded-xl">
                <Fuel className="text-secondary" size={24} />
              </div>
              <span className="text-secondary font-bold font-label text-sm">+5.2%</span>
            </div>
            <p className="text-on-surface-variant font-medium">Bencina</p>
            <p className="text-on-surface text-2xl font-bold mt-1">{formatCurrency(totalFuel)}</p>
            <div className="w-full bg-surface-container-highest h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-secondary h-full" style={{ width: '65%' }}></div>
            </div>
          </div>

          <div className="bg-surface-container-low p-6 rounded-[2rem] border-b-4 border-primary transition-all hover:bg-surface-container-high">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-primary-fixed p-3 rounded-xl">
                <Receipt className="text-primary" size={24} />
              </div>
              <span className="text-primary font-bold font-label text-sm">-2.1%</span>
            </div>
            <p className="text-on-surface-variant font-medium">TAG, Peajes & Parking</p>
            <p className="text-on-surface text-2xl font-bold mt-1">{formatCurrency(totalTagTolls)}</p>
            <div className="w-full bg-surface-container-highest h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-primary h-full" style={{ width: '40%' }}></div>
            </div>
          </div>

          <div className="bg-surface-container-low p-6 rounded-[2rem] border-b-4 border-outline transition-all hover:bg-surface-container-high">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-surface-container-highest p-3 rounded-xl">
                <LineChart className="text-outline" size={24} />
              </div>
              <span className="text-outline font-bold font-label text-sm">Estable</span>
            </div>
            <p className="text-on-surface-variant font-medium">Depreciación</p>
            <p className="text-on-surface text-2xl font-bold mt-1">{formatCurrency(totalDepreciation)}</p>
            <div className="w-full bg-surface-container-highest h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-outline h-full" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Trips */}
      <div className="mt-12">
        <div className="flex justify-between items-end mb-6">
          <h3 className="font-headline text-on-surface text-2xl font-bold">Recorridos Recientes</h3>
          <button onClick={onViewHistory} className="text-primary font-semibold text-sm hover:underline">Ver Historial</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentTrips.length === 0 ? (
            <p className="text-on-surface-variant text-sm col-span-full">No hay recorridos registrados aún.</p>
          ) : (
            recentTrips.map((trip) => (
              <div key={trip.id} className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <Target className="text-primary w-5 h-5" />
                  <div className="w-0.5 h-6 bg-outline-variant opacity-30 my-1"></div>
                  <MapPin className="text-error w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <p className="text-on-surface font-bold truncate max-w-[150px]">{trip.origin}</p>
                    <p className="text-on-surface-variant text-xs">{new Date(trip.date).toLocaleDateString()}</p>
                  </div>
                  <p className="text-on-surface font-bold mt-2 truncate max-w-[200px]">{trip.destination}</p>
                </div>
                <div className="text-right">
                  <p className="text-primary font-black">{formatCurrency(trip.costs.total)}</p>
                  <p className="text-on-surface-variant text-[10px] uppercase font-bold tracking-tighter">Total</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
