export enum HttpCode {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500,
}

export enum ChargingStationStatus {
  ACTIVE = "activa",
  MAINTENANCE = "mantenimiento",
  FULL = "full",
  OUT_OF_SERVICE = "fuera_de_servicio",
  INACTIVE = "inactiva",
}

export enum RentalStatus {
  ACTIVE = "activa",
  PENDING = "pendiente",
  COMPLETED = "completada",
  CANCELLED = "cancelada",
  IN_PROGRESS = "en progreso",
}

export enum BatteryStatus {
  SUCCESSFULLY_RETURNED = 1,
  UNSUCCESSFUL_NO_CONFIRMATION = 0,
  RETURNED_LOCK_NOT_IN_POSITION = 2,
  LAST_EJECTION_FAILED = 3,
  BRAND_PREFIX_ISOLATION_ENABLED = 4,
}

export enum StationSlotStatus {
  CHARGING = 0 | 1 | 2,
  OCCUPIED = 0 | 1,
  LOCKED = 0 | 1,
  DISABLED = 0 | 1 | 2 | 4,
}

export enum StationLocationType {
  SHOPPING_MALL = "centro_comercial",
  PUBLIC_PARKING = "estacionamiento_publico",
  AIRPORT = "aeropuerto",
  HOTEL = "hotel",
  RESTAURANT = "restaurante",
  SUPERMARKET = "supermercado",
  GAS_STATION = "estacion_de_servicio",
  OFFICE = "oficina",
  PARK = "parque",
  UNIVERSITY = "universidad",
  HOSPITAL = "hospital",
  GYM = "gimnasio",
  TRAIN_STATION = "estacion_de_tren",
  BUS_STATION = "estacion_de_autobus",
  CONVENTION_CENTER = "centro_de_convenciones",
  RESIDENTIAL_AREA = "zona_residencial",
  OTHER = "otro",
  EVENT_CENTER = "centro_de_eventos",
}

export const networkType = {
  CUATROG: "4G",
  WIFI: "WIFI",
} as const;

export type networkType = (typeof networkType)[keyof typeof networkType];
