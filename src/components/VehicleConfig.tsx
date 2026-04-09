import React, { useState } from 'react';
import { VehicleConfig } from '../types';
import { Car, Bike, Check, LineChart } from 'lucide-react';

interface VehicleConfigProps {
  config: VehicleConfig;
  onSave: (config: VehicleConfig) => void;
}

export default function VehicleConfigView({ config, onSave }: VehicleConfigProps) {
  const [type, setType] = useState<'auto' | 'moto'>(config.type);
  const [plate, setPlate] = useState(config.plate);
  const [consumption, setConsumption] = useState(config.consumption);
  const [insurance, setInsurance] = useState(config.insurance);
  const [mileage, setMileage] = useState(config.mileage);
  const [price, setPrice] = useState(config.price);
  const [maintenance, setMaintenance] = useState(config.maintenance);
  const [tires, setTires] = useState(config.tires);

  const handleSave = () => {
    onSave({ type, plate, consumption, insurance, mileage, price, maintenance, tires });
  };

  return (
    <main className="max-w-5xl mx-auto px-6 py-8 pb-32">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-2/3 space-y-8">
          <section>
            <h2 className="text-3xl font-extrabold tracking-tight text-primary mb-2">Vehicle Configuration</h2>
            <p className="text-on-surface-variant text-sm max-w-xl">
              Configure las especificaciones técnicas para el cálculo preciso de costos operativos y depreciación institucional según normativas vigentes.
            </p>
          </section>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setType('auto')}
              className={`relative flex flex-col items-center justify-center p-8 rounded-xl border-2 transition-all group ${
                type === 'auto' 
                  ? 'bg-surface-container-lowest border-primary ring-4 ring-primary/5' 
                  : 'bg-surface-container-low border-transparent hover:border-outline-variant'
              }`}
            >
              <Car className={`w-10 h-10 mb-3 ${type === 'auto' ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary'}`} />
              <span className={`font-headline font-bold ${type === 'auto' ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary'}`}>Auto</span>
              {type === 'auto' && (
                <div className="absolute top-3 right-3 h-4 w-4 rounded-full bg-primary flex items-center justify-center">
                  <Check size={12} className="text-white font-bold" />
                </div>
              )}
            </button>
            <button 
              onClick={() => setType('moto')}
              className={`relative flex flex-col items-center justify-center p-8 rounded-xl border-2 transition-all group ${
                type === 'moto' 
                  ? 'bg-surface-container-lowest border-primary ring-4 ring-primary/5' 
                  : 'bg-surface-container-low border-transparent hover:border-outline-variant'
              }`}
            >
              <Bike className={`w-10 h-10 mb-3 ${type === 'moto' ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary'}`} />
              <span className={`font-headline font-bold ${type === 'moto' ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary'}`}>Moto</span>
              {type === 'moto' && (
                <div className="absolute top-3 right-3 h-4 w-4 rounded-full bg-primary flex items-center justify-center">
                  <Check size={12} className="text-white font-bold" />
                </div>
              )}
            </button>
          </div>

          <div className="bg-surface-container-low p-8 rounded-[2rem] space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold tracking-wide uppercase text-on-primary-fixed-variant">Patente del Vehículo</label>
                <input 
                  type="text" 
                  value={plate}
                  onChange={(e) => setPlate(e.target.value)}
                  className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:bg-white transition-all text-primary font-bold uppercase tracking-widest"
                  placeholder="ABCD-12"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold tracking-wide uppercase text-on-primary-fixed-variant">Consumo Mixto (km/l)</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={consumption}
                  onChange={(e) => setConsumption(Number(e.target.value))}
                  className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:bg-white transition-all text-primary font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold tracking-wide uppercase text-on-primary-fixed-variant">Compañía de Seguro</label>
                <select 
                  value={insurance}
                  onChange={(e) => setInsurance(e.target.value)}
                  className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:bg-white transition-all text-on-surface"
                >
                  <option>BCI Seguros</option>
                  <option>HDI Seguros</option>
                  <option>Mapfre</option>
                  <option>Sura</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold tracking-wide uppercase text-on-primary-fixed-variant">Kilometraje Actual</label>
                <input 
                  type="number" 
                  value={mileage}
                  onChange={(e) => setMileage(Number(e.target.value))}
                  className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:bg-white transition-all text-primary font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold tracking-wide uppercase text-on-primary-fixed-variant">Valor Vehículo (CLP)</label>
                <input 
                  type="number" 
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:bg-white transition-all text-primary font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold tracking-wide uppercase text-on-primary-fixed-variant">Costo Mantención (cada 10k)</label>
                <input 
                  type="number" 
                  value={maintenance}
                  onChange={(e) => setMaintenance(Number(e.target.value))}
                  className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:bg-white transition-all text-primary font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold tracking-wide uppercase text-on-primary-fixed-variant">Costo 4 Neumáticos</label>
                <input 
                  type="number" 
                  value={tires}
                  onChange={(e) => setTires(Number(e.target.value))}
                  className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:bg-white transition-all text-primary font-medium"
                />
              </div>
            </div>
            <div className="pt-4">
              <button 
                onClick={handleSave}
                className="w-full bg-gradient-to-r from-primary to-primary-container text-white font-headline font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all ease-out duration-300 transform active:scale-[0.98]"
              >
                Guardar Perfil de Vehículo
              </button>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/3 space-y-6">
          <div className="bg-surface-container-lowest p-6 rounded-[2rem] border border-outline-variant/15 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <LineChart className="text-secondary-container" size={24} />
              <h3 className="font-headline font-bold text-primary">Análisis de Depreciación</h3>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
              Basado en la metodología de <span className="font-semibold text-primary">HDI Seguros</span>. Se asume una depreciación anual del 5% (post 1er año) y 20.000 km recorridos al año.
            </p>
            <div className="bg-surface-container-low p-4 rounded-lg space-y-3">
              <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-outline">
                <span>Metodología</span>
                <span className="text-on-surface">HDI Seguros (5% anual)</span>
              </div>
              <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-outline">
                <span>Neumáticos (50k km)</span>
                <span className="text-on-surface">Según config.</span>
              </div>
              <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-outline">
                <span>Seguro Mensual</span>
                <span className="text-on-surface">1 UF</span>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden bg-primary p-6 rounded-[2rem] text-white">
            <div className="relative z-10">
              <h4 className="font-headline font-bold mb-2">Optimización de Gastos</h4>
              <p className="text-sm text-on-primary-container">Mantener el kilometraje actualizado permite una predicción del 98% en costos de mantenimiento preventivo.</p>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary-container rounded-full opacity-50 blur-xl"></div>
          </div>
          
          <div className="rounded-xl overflow-hidden aspect-video bg-slate-200">
             <img 
              src="https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800" 
              alt="Vehicle" 
              className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
