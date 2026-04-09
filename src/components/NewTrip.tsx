import React, { useState, useEffect } from 'react';
import { VehicleConfig, Trip, TripCosts } from '../types';
import { calculateTripCosts, formatCurrency } from '../utils';
import { getRouteDetails } from '../services/routeService';
import { MapPin, Flag, FileText, Fuel, Info, Save, Search, Loader2 } from 'lucide-react';

interface NewTripProps {
  vehicleConfig: VehicleConfig;
  onSave: (trip: Trip) => void;
  onCancel: () => void;
}

export default function NewTrip({ vehicleConfig, onSave, onCancel }: NewTripProps) {
  const [origin, setOrigin] = useState('Av. Vitacura 2670, Las Condes');
  const [destination, setDestination] = useState('Aeropuerto Arturo Merino Benitez');
  const [mapUrl, setMapUrl] = useState('https://maps.google.com/maps?q=Santiago,Chile&output=embed');
  
  // Route details from API
  const [distance, setDistance] = useState(0);
  const [baseTagCost, setBaseTagCost] = useState(0);
  const [baseTollsCost, setBaseTollsCost] = useState(0);
  const [routeSummary, setRouteSummary] = useState('Ingresa origen y destino para calcular la ruta exacta.');
  const [isCalculating, setIsCalculating] = useState(false);

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [costCenter, setCostCenter] = useState('Operaciones RM');
  const [responsible, setResponsible] = useState('Sovereign User');
  
  const [fuelType, setFuelType] = useState<'93' | '95' | '97' | 'D-S'>('95');
  const [consumption, setConsumption] = useState(vehicleConfig.consumption);
  const [station, setStation] = useState('Copec');
  const [useTag, setUseTag] = useState(true);
  const [useTolls, setUseTolls] = useState(true);
  const [parkingCost, setParkingCost] = useState(0);

  const [costs, setCosts] = useState<TripCosts>({ fuel: 0, tag: 0, tolls: 0, parking: 0, depreciation: 0, total: 0 });

  useEffect(() => {
    setCosts(calculateTripCosts(distance, consumption, fuelType, baseTagCost, baseTollsCost, parkingCost, useTag, useTolls, vehicleConfig));
  }, [distance, consumption, fuelType, baseTagCost, baseTollsCost, parkingCost, useTag, useTolls, vehicleConfig]);

  const handleCalculateRoute = async () => {
    if (!origin || !destination) return;
    
    setIsCalculating(true);
    
    const avoidTolls = (!useTag || !useTolls) ? 't' : '';
    setMapUrl(`https://maps.google.com/maps?saddr=${encodeURIComponent(origin)}&daddr=${encodeURIComponent(destination)}&dirflg=${avoidTolls}&output=embed`);

    const details = await getRouteDetails(origin, destination, useTag, useTolls);
    setIsCalculating(false);

    if (details) {
      setDistance(details.distance);
      setBaseTagCost(details.tagCost);
      setBaseTollsCost(details.tollsCost);
      setRouteSummary(details.routeSummary);
    } else {
      setRouteSummary('Error al calcular la ruta. Por favor intenta nuevamente.');
    }
  };

  const handleSave = () => {
    if (!origin || !destination || distance === 0) return;
    
    const newTrip: Trip = {
      id: Math.random().toString(36).substring(7),
      origin,
      destination,
      distance,
      date,
      costCenter,
      responsible,
      fuelType,
      station,
      useTag,
      useTolls,
      costs,
    };
    onSave(newTrip);
  };

  const handleSaveAndAddNext = () => {
    if (!origin || !destination || distance === 0) return;
    
    const newTrip: Trip = {
      id: Math.random().toString(36).substring(7),
      origin,
      destination,
      distance,
      date,
      costCenter,
      responsible,
      fuelType,
      station,
      useTag,
      useTolls,
      costs,
    };
    
    // Guardamos el viaje pero no cerramos la pantalla
    onSave(newTrip, true);
    
    // El destino actual pasa a ser el nuevo origen
    setOrigin(destination);
    setDestination('');
    setDistance(0);
    setBaseTagCost(0);
    setBaseTollsCost(0);
    setParkingCost(0);
    setRouteSummary('Ingresa el nuevo destino para calcular el siguiente tramo.');
  };

  return (
    <main className="max-w-6xl mx-auto px-4 md:px-8 pt-6 pb-56">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 space-y-6">
          {/* Map Area */}
          <div className="relative w-full aspect-video md:aspect-[21/9] rounded-[2rem] overflow-hidden shadow-lg group">
            <iframe 
              src={mapUrl}
              className="w-full h-full border-0 filter grayscale-[20%] contrast-[110%]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute top-4 left-4 right-4 flex flex-col md:flex-row gap-3 pointer-events-none">
              <div className="bg-white/90 backdrop-blur-md flex-1 rounded-xl p-3 flex items-center gap-3 border border-outline-variant/15 pointer-events-auto">
                <MapPin className="text-primary" size={20} />
                <div className="flex flex-col w-full">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">Origen</span>
                  <input 
                    type="text" 
                    value={origin}
                    onChange={(e) => { setOrigin(e.target.value); setDistance(0); }}
                    className="bg-transparent border-none p-0 focus:ring-0 text-sm font-semibold text-primary w-full"
                  />
                </div>
              </div>
              <div className="bg-white/90 backdrop-blur-md flex-1 rounded-xl p-3 flex items-center gap-3 border border-outline-variant/15 pointer-events-auto">
                <Flag className="text-secondary" size={20} />
                <div className="flex flex-col w-full">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">Destino</span>
                  <input 
                    type="text" 
                    placeholder="Ingresar destino..."
                    value={destination}
                    onChange={(e) => { setDestination(e.target.value); setDistance(0); }}
                    className="bg-transparent border-none p-0 focus:ring-0 text-sm font-semibold text-primary w-full placeholder:text-primary/50"
                  />
                </div>
              </div>
            </div>
            <div className="absolute bottom-4 right-4">
              <button 
                onClick={handleCalculateRoute}
                disabled={isCalculating}
                className="bg-primary text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg hover:bg-primary-container transition-colors disabled:opacity-70"
              >
                {isCalculating ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
                {isCalculating ? 'Calculando...' : 'Buscar Ruta Exacta'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* General Info */}
            <div className="bg-surface-container-lowest p-6 rounded-[2rem] border border-outline-variant/15">
              <h3 className="font-headline font-bold text-lg text-primary mb-6 flex items-center gap-2">
                <FileText size={20} />
                Información General
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-widest font-bold text-on-surface-variant mb-1 ml-1">Patente</label>
                  <input 
                    type="text" 
                    value={vehicleConfig.plate}
                    readOnly
                    className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 px-4 font-mono font-bold text-primary transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-on-surface-variant mb-1 ml-1">Fecha</label>
                    <input 
                      type="date" 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 px-4 text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-on-surface-variant mb-1 ml-1">Centro de Costo</label>
                    <input 
                      type="text"
                      value={costCenter}
                      onChange={(e) => setCostCenter(e.target.value)}
                      className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 px-4 text-sm font-medium"
                      placeholder="Ej: Operaciones RM"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-widest font-bold text-on-surface-variant mb-1 ml-1">Responsable</label>
                  <input 
                    type="text" 
                    value={responsible}
                    onChange={(e) => setResponsible(e.target.value)}
                    className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 px-4 text-sm font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Fuel & Efficiency */}
            <div className="bg-surface-container-lowest p-6 rounded-[2rem] border border-outline-variant/15">
              <h3 className="font-headline font-bold text-lg text-primary mb-6 flex items-center gap-2">
                <Fuel size={20} />
                Suministro & Eficiencia
              </h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-widest font-bold text-on-surface-variant mb-3 ml-1">Tipo de Combustible</label>
                  <div className="flex gap-2">
                    {['93', '95', '97', 'D-S'].map((type) => (
                      <button 
                        key={type}
                        onClick={() => setFuelType(type as any)}
                        className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                          fuelType === type 
                            ? 'bg-primary text-on-primary shadow-sm' 
                            : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-on-surface-variant mb-1 ml-1">Consumo (km/l)</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        step="0.1"
                        value={consumption}
                        onChange={(e) => setConsumption(Number(e.target.value))}
                        className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 px-4 text-sm font-bold text-primary"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-on-surface-variant/50">KM/L</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-on-surface-variant mb-1 ml-1">Estación</label>
                    <select 
                      value={station}
                      onChange={(e) => setStation(e.target.value)}
                      className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 px-4 text-sm font-medium"
                    >
                      <option>Copec</option>
                      <option>Shell</option>
                      <option>Petrobras</option>
                      <option>Aramco</option>
                    </select>
                  </div>
                </div>
                <div className="pt-2 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center justify-between flex-1 bg-surface-container-low rounded-xl px-4 py-3">
                      <span className="text-xs font-bold text-primary">TAG</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer" 
                          checked={useTag} 
                          onChange={(e) => { 
                            setUseTag(e.target.checked); 
                            setDistance(0); 
                            setRouteSummary('Opciones de ruta modificadas. Vuelve a calcular la ruta exacta.'); 
                          }} 
                        />
                        <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between flex-1 bg-surface-container-low rounded-xl px-4 py-3">
                      <span className="text-xs font-bold text-primary">Peajes</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer" 
                          checked={useTolls} 
                          onChange={(e) => { 
                            setUseTolls(e.target.checked); 
                            setDistance(0); 
                            setRouteSummary('Opciones de ruta modificadas. Vuelve a calcular la ruta exacta.'); 
                          }} 
                        />
                        <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-[11px] uppercase tracking-widest font-bold text-on-surface-variant mb-1 ml-1">Costo Parking / Estacionamiento (CLP)</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        value={parkingCost}
                        onChange={(e) => setParkingCost(Number(e.target.value))}
                        className="w-full bg-surface-container-low border-0 border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 px-4 text-sm font-bold text-primary"
                        placeholder="0"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-on-surface-variant/50">CLP</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-full md:w-80 space-y-6">
          <div className="bg-primary text-on-primary p-6 rounded-2xl shadow-xl transform hover:-translate-y-1 transition-transform duration-300 ease-out overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-container opacity-50"></div>
            <div className="relative z-10">
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-black opacity-70 mb-4">Estimación de Ruta</h4>
              <div className="space-y-6">
                <div>
                  <span className="text-xs opacity-60">Distancia Exacta</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-manrope font-extrabold tracking-tight">
                      {distance.toFixed(1)}
                    </span>
                    <span className="text-sm font-bold opacity-60">KM</span>
                  </div>
                </div>
                <div className="h-[1px] bg-on-primary/10"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold opacity-60">Costo Comb.</span>
                    <p className="text-lg font-bold">{formatCurrency(costs.fuel)}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold opacity-60">Costo TAG</span>
                    <p className="text-lg font-bold">{formatCurrency(costs.tag)}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold opacity-60">Peajes</span>
                    <p className="text-lg font-bold">{formatCurrency(costs.tolls)}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold opacity-60">Parking</span>
                    <p className="text-lg font-bold">{formatCurrency(costs.parking)}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold opacity-60">Depreciación</span>
                    <p className="text-lg font-bold">{formatCurrency(costs.depreciation)}</p>
                  </div>
                </div>
                <div className="pt-4">
                  <span className="text-[11px] uppercase font-bold text-on-primary-container">Total Estimado</span>
                  <p className="text-4xl font-manrope font-black tracking-tighter text-on-primary-container">
                    {formatCurrency(costs.total)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low p-5 rounded-2xl">
            <h5 className="text-xs font-black text-primary uppercase tracking-widest mb-3 flex items-center gap-2">
              <Info size={16} />
              Detalle de Ruta
            </h5>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {routeSummary}
            </p>
          </div>
        </div>
      </div>

      {/* Fixed Action Bar */}
      <div className="fixed bottom-[88px] left-0 w-full z-40 bg-white/80 backdrop-blur-xl border-t border-slate-200/20 px-4 py-3 shadow-[0_-12px_24px_rgba(0,32,104,0.06)]">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="hidden md:flex flex-col">
            <span className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant">Estado de Registro</span>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${distance > 0 ? 'bg-tertiary-container' : 'bg-secondary'}`}></span>
              <span className="text-xs font-bold text-primary">
                {distance > 0 ? 'Listo para procesar' : 'Requiere cálculo de ruta'}
              </span>
            </div>
          </div>
          <div className="flex-1 md:flex-none flex gap-2">
            <button 
              onClick={handleSaveAndAddNext}
              disabled={distance === 0}
              className="flex-1 md:w-auto py-2 px-3 rounded-xl bg-surface-container-highest text-primary font-bold text-xs hover:bg-slate-200 transition-colors transform active:scale-95 ease-out duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              + Siguiente Tramo
            </button>
            <button 
              onClick={handleSave}
              disabled={distance === 0}
              className="flex-[2] md:w-auto py-2 px-4 rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary font-manrope font-black text-xs tracking-wide shadow-lg shadow-primary/20 hover:shadow-primary/30 transform active:scale-95 ease-out duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={16} />
              Finalizar Rendición
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
