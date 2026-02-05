import { StationLocationType } from "../../../../shared/application/interfaces";

interface GeoPoint {
  type: "Point";
  coordinates: [number, number];
}

export interface CreateLocationDto {
  name: string;
  address: string;
  city: string;
  location_type: StationLocationType;
  opening_hours: string;
  location?: GeoPoint;
}
