import { StationLocationType } from "../../../../shared/application/interfaces";

export class StationLocationEntity {
  constructor(
    public id: number,
    public name: string,
    public address: string,
    public location: string,
    public city: string,
    public location_type: StationLocationType,
    public status: StationLocationType,
    public opening_hours: string
  ) {}

  static fromObject(object: { [key: string]: any }): StationLocationEntity {
    const { id, name, address, location, city, location_type, status, opening_hours } = object;

    return new StationLocationEntity(id, name, address, location, city, location_type, status, opening_hours);
  }
}
