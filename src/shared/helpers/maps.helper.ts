import axios from "axios";

import { envs } from "../infraestructure/config";
import { AppError } from "../domain/errors";

export class MapsHelper {
  static async getLocationFromCoordinates(latitude: string, longitude: string) {
    const apiKey = envs.GOOGLE_MAPS_PLATFORM_API_KEY;

    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`;

    try {
      const response = await axios.get(url);

      const data = response.data;

      if (data.status === "OK" && data.results.length > 0) {
        return data.results[0].formatted_address;
      } else {
        throw AppError.badRequest("No se encontró la ubicación");
      }
    } catch (error) {
      throw AppError.badRequest(error as string);
    }
  }

  static async getCoordinatesFromAddress(address: string) {
    const apiKey = envs.GOOGLE_MAPS_PLATFORM_API_KEY;

    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
      address
    )}&key=${apiKey}`;

    try {
      const response = await axios.get(url);

      const data = response.data;

      if (data.status === "OK" && data.results.length > 0) {
        const location = data.results[0].geometry.location;

        return {
          latitude: location.lat,
          longitude: location.lng,
        };
      } else {
        throw AppError.badRequest("No se encontraron coordenadas para la dirección proporcionada");
      }
    } catch (error) {
      throw AppError.badRequest(error as string);
    }
  }
}
