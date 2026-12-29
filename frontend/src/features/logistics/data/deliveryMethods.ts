export interface DeliveryMethod {
  id: string;
  nameEn: string;
  nameSw: string;
  fulfillment: 'rider' | 'courier' | 'pickup';
  speed: 'standard' | 'express' | 'scheduled';
  active: boolean;
}

export const deliveryMethods: readonly DeliveryMethod[] = [
  {
    id: 'independent-rider',
    nameEn: 'Independent rider delivery',
    nameSw: 'Usafirishaji wa mpanda baiskeli',
    fulfillment: 'rider',
    speed: 'standard',
    active: true,
  },
  {
    id: 'local-courier',
    nameEn: 'Local courier delivery',
    nameSw: 'Usafirishaji wa kuria wa eneo',
    fulfillment: 'courier',
    speed: 'standard',
    active: true,
  },
  {
    id: 'inter-county-courier',
    nameEn: 'Inter-county courier delivery',
    nameSw: 'Usafirishaji wa kuria kati ya kaunti',
    fulfillment: 'courier',
    speed: 'standard',
    active: true,
  },
  {
    id: 'express',
    nameEn: 'Express delivery',
    nameSw: 'Usafirishaji wa haraka',
    fulfillment: 'courier',
    speed: 'express',
    active: true,
  },
  {
    id: 'scheduled',
    nameEn: 'Scheduled delivery',
    nameSw: 'Usafirishaji uliopangwa',
    fulfillment: 'courier',
    speed: 'scheduled',
    active: true,
  },
  {
    id: 'customer-pickup',
    nameEn: 'Customer pickup',
    nameSw: 'Kuchukua na mteja',
    fulfillment: 'pickup',
    speed: 'scheduled',
    active: true,
  },
];
