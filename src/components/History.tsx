import React from 'react';
import { Trip } from '../types';
import { formatCurrency } from '../utils';
import { Calendar, Building2, ChevronDown, Receipt, Filter, Download, ChevronRight, Car, Fuel, Route } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface HistoryProps {
  trips: Trip[];
}

export default function HistoryView({ trips }: HistoryProps) {
  const totalPending = trips.reduce((sum, trip) => sum + trip.costs.total, 0);

  const handleGeneratePDF = () => {
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(20);
    doc.text('Reporte de Rendición - RindeCar Check', 14, 22);
    
    // Summary
    doc.setFontSize(12);
    doc.text(`Total a Rendir: ${formatCurrency(totalPending)}`, 14, 32);
    doc.text(`Fecha de Emisión: ${new Date().toLocaleDateString()}`, 14, 40);
    
    // Table
    const tableData = trips.map(trip => [
      new Date(trip.date).toLocaleDateString(),
      trip.costCenter,
      `${trip.origin} -> ${trip.destination}`,
      `${trip.distance} km`,
      formatCurrency(trip.costs.total)
    ]);

    autoTable(doc, {
      startY: 50,
      head: [['Fecha', 'Centro de Costo', 'Ruta', 'Distancia', 'Total']],
      body: tableData,
    });

    doc.save('rendicion_gastos.pdf');
  };

  return (
    <main className="max-w-5xl mx-auto px-6 pt-8 pb-32">
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 items-start">
        <div className="md:col-span-7 space-y-6">
          <h2 className="text-4xl font-extrabold tracking-tight text-primary">History & Expenses</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Review and reconcile your fleet operations. Manage trip logs and generate formal reimbursement requests for the current fiscal period.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 bg-surface-container-low rounded-xl">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Date Range</label>
              <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-3 rounded-lg border border-outline-variant/15">
                <Calendar className="text-outline w-4 h-4" />
                <span className="text-sm font-medium">Oct 01 - Oct 31, 2023</span>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Cost Center</label>
              <div className="flex items-center justify-between bg-surface-container-lowest px-4 py-3 rounded-lg border border-outline-variant/15">
                <div className="flex items-center gap-2">
                  <Building2 className="text-outline w-4 h-4" />
                  <span className="text-sm font-medium">Chile Sales Div.</span>
                </div>
                <ChevronDown className="text-outline w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="bg-gradient-to-br from-primary to-primary-container p-8 rounded-2xl shadow-lg text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <span className="text-on-primary-container text-xs font-bold uppercase tracking-[0.2em]">Pending Reimbursement</span>
                  <div className="text-5xl font-black mt-2 tracking-tighter">
                    {formatCurrency(totalPending)} <span className="text-lg font-normal opacity-70">CLP</span>
                  </div>
                </div>
                <div className="bg-white/10 p-3 rounded-full backdrop-blur-md">
                  <Receipt size={24} />
                </div>
              </div>
              <button onClick={handleGeneratePDF} className="w-full bg-white text-primary font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-surface-bright transition-all active:scale-95">
                <Receipt size={20} />
                Generar Reporte de Rendición (PDF)
              </button>
              <p className="text-[10px] mt-4 opacity-60 text-center uppercase tracking-widest font-semibold">Includes {trips.length} unreconciled trips</p>
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-2 mb-6">
          <h3 className="font-bold text-primary text-xl">Chronological Trips</h3>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-on-surface-variant hover:text-primary transition-colors">
              <Filter size={16} /> Filter
            </button>
            <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-on-surface-variant hover:text-primary transition-colors">
              <Download size={16} /> Export CSV
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {trips.length === 0 ? (
            <p className="text-on-surface-variant text-sm">No trips found for this period.</p>
          ) : (
            trips.map((trip, index) => (
              <div key={trip.id} className="bg-surface-container-lowest p-5 rounded-xl flex flex-wrap md:flex-nowrap items-center gap-6 hover:shadow-lg transition-all group border border-transparent hover:border-outline-variant/10">
                <div className={`p-4 rounded-full transition-colors duration-300 ${
                  index % 3 === 0 ? 'bg-surface-container-low text-primary group-hover:bg-primary group-hover:text-white' :
                  index % 3 === 1 ? 'bg-surface-container-highest text-secondary' :
                  'bg-surface-container-low text-primary group-hover:bg-primary group-hover:text-white'
                }`}>
                  {index % 3 === 0 ? <Car size={24} /> : index % 3 === 1 ? <Fuel size={24} /> : <Route size={24} />}
                </div>
                
                <div className="flex-grow min-w-[200px]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-on-surface truncate max-w-[250px]">{trip.origin} ➔ {trip.destination}</span>
                    <span className="bg-tertiary-container/10 text-on-tertiary-container px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tighter">
                      Pendiente
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-on-surface-variant">
                    <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(trip.date).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1"><Route size={14} /> {trip.distance} km</span>
                  </div>
                </div>
                
                <div className="flex md:flex-col items-end gap-1 min-w-[120px]">
                  <div className="text-xl font-bold text-on-surface">{formatCurrency(trip.costs.total)}</div>
                  <div className="text-[10px] uppercase font-bold text-outline-variant tracking-widest">Transport Cost</div>
                </div>
                
                <button className="p-2 rounded-full hover:bg-surface-container-low text-outline">
                  <ChevronRight size={20} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
