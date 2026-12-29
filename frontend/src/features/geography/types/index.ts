export interface Country {
  id: string;
  code: string;
  name: string;
  active: boolean;
}

export interface County {
  id: string;
  code: string;
  name: string;
  countryId: string;
  active: boolean;
}

export interface Town {
  id: string;
  name: string;
  countyId: string;
  kind: 'town' | 'service-centre';
  active: boolean;
}

export type ServiceCentre = Town & { kind: 'service-centre' };

export interface Neighbourhood {
  id: string;
  name: string;
  townId: string;
  kind:
    | 'estate'
    | 'village'
    | 'neighbourhood'
    | 'residential-area'
    | 'commercial-area'
    | 'service-area';
  active: boolean;
  verified: boolean;
}

export interface Estate extends Neighbourhood {
  kind: 'estate';
}

export interface GeographicCoordinates {
  latitude: number;
  longitude: number;
  accuracyMetres?: number;
  timestamp?: number;
  source: 'geolocation' | 'map' | 'manual';
}

export interface Address {
  countryId: string;
  countyId: string;
  townId: string;
  neighbourhoodId?: string;
  manualNeighbourhood?: string;
  street?: string;
  buildingName?: string;
  houseNumber?: string;
  landmark?: string;
  recipientName?: string;
  recipientTelephone?: string;
  deliveryInstructions?: string;
  label?: 'Home' | 'Work' | 'Business' | 'Other';
}

export interface DeliveryAddress extends Address {
  id?: string;
  coordinates?: GeographicCoordinates;
}

export interface LocationSelection {
  countryId: string;
  countyId: string;
  townId: string;
  neighbourhoodId?: string;
  manualNeighbourhood?: string;
  coordinates?: GeographicCoordinates;
}

export type ServiceAvailability =
  | 'unknown'
  | 'checking'
  | 'available'
  | 'unavailable'
  | 'temporarily_unavailable';

export interface DeliveryZone {
  id: string;
  name: string;
  countyIds: string[];
  townIds: string[];
  active: boolean;
}
