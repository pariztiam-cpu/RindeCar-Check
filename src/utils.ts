import { VehicleConfig } from './types';

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const FUEL_PRICES = {
  '93': 1250,
  '95': 1300,
  '97': 1350,
  'D-S': 1050,
};

export const calculateTripCosts = (
  distance: number,
  consumption: number,
  fuelType: '93' | '95' | '97' | 'D-S',
  baseTagCost: number,
  baseTollsCost: number,
  parkingCost: number,
  useTag: boolean,
  useTolls: boolean,
  vehicleConfig: VehicleConfig
) => {
  const fuelCost = (distance / consumption) * FUEL_PRICES[fuelType];
  const tagCost = useTag ? baseTagCost : 0;
  const tollsCost = useTolls ? baseTollsCost : 0;
  
  // Dynamic depreciation calculation based on HDI Seguros methodology
  // HDI states: 20% initial drop, then 5% annually. 
  // For ongoing operational costs, we use the 5% annual depreciation rate.
  const annualDepreciationRate = 0.05; 
  const annualKm = 20000;
  
  // Parse insurance cost (assuming monthly UF, 1 UF ~ 38000 CLP)
  const insuranceMonthly = 38000; 
  const insurancePerKm = (insuranceMonthly * 12) / annualKm;
  
  const tiresPerKm = vehicleConfig.tires / 50000; // Assuming 50k km lifespan for 4 tires
  const maintenancePerKm = vehicleConfig.maintenance / 10000; // Assuming 10k km per maintenance
  const depreciationPerKm = (vehicleConfig.price * annualDepreciationRate) / annualKm;
  
  const totalDepreciationPerKm = insurancePerKm + tiresPerKm + maintenancePerKm + depreciationPerKm;
  const depreciationCost = distance * totalDepreciationPerKm;

  return {
    fuel: Math.round(fuelCost),
    tag: Math.round(tagCost),
    tolls: Math.round(tollsCost),
    parking: Math.round(parkingCost),
    depreciation: Math.round(depreciationCost),
    total: Math.round(fuelCost + tagCost + tollsCost + parkingCost + depreciationCost),
  };
};
