export interface VehicleType {
  id: string;
  nameEn: string;
  nameSw: string;
  active: boolean;
  refrigeratedCapable: boolean;
  specialHandlingSupported: boolean;
}

export const vehicleTypes: readonly VehicleType[] = [
  'Bicycle',
  'Motorcycle',
  'Three-wheeler',
  'Car',
  'Pickup',
  'Van',
  'Light truck',
  'Medium truck',
  'Heavy truck',
  'Other approved vehicle',
].map((name, index) => ({
  id: `vehicle-${index + 1}`,
  nameEn: name,
  nameSw: [
    'Baiskeli',
    'Pikipiki',
    'Gari la magurudumu matatu',
    'Gari',
    'Pickup',
    'Van',
    'Lori nyepesi',
    'Lori la wastani',
    'Lori kubwa',
    'Gari nyingine iliyoidhinishwa',
  ][index]!,
  active: true,
  refrigeratedCapable: false,
  specialHandlingSupported: false,
}));
