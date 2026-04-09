export interface VehicleConfig {
  type: 'auto' | 'moto';
  plate: string;
  consumption: number;
  insurance: string;
  mileage: number;
  price: number;
  maintenance: number;
  tires: number;
}

export interface TripCosts {
  fuel: number;
  tag: number;
  tolls: number;
  parking: number;
  depreciation: number;
  total: number;
}

export interface Trip {
  id: string;
  origin: string;
  destination: string;
  distance: number;
  date: string;
  costCenter: string;
  responsible: string;
  fuelType: '93' | '95' | '97' | 'D-S';
  station: string;
  useTag: boolean;
  useTolls: boolean;
  costs: TripCosts;
}
