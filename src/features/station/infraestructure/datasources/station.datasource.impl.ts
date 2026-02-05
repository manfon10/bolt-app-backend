import { Sequelize } from "sequelize";

import Battery from "../../../../shared/infraestructure/database/sequelize/models/battery.model";
import StationLocation from "../../../../shared/infraestructure/database/sequelize/models/station-location.model";
import StationSlot from "../../../../shared/infraestructure/database/sequelize/models/station-slot.model";
import Station from "../../../../shared/infraestructure/database/sequelize/models/station.model";

import { CreateStationDto, CreateStationSlotDto, CreateBatteryDto } from "../../application/dtos";
import {
  SlotOccupancyStatus,
  SlotLockStatus,
  SlotDisableStatus,
  SlotChargingStatus,
  SlotStatus,
  BatteryReturnStatus,
} from "../../application/interfaces";

import { StationDataSource } from "../../domain/datasources";
import { StationEntity, StationSlotEntity, BatteryEntity } from "../../domain/entities";

export class StationDatasourceImpl implements StationDataSource {
  async create(data: CreateStationDto): Promise<StationEntity> {
    const station = await Station.create(data);

    return StationEntity.fromObject(station);
  }

  async createOrUpdateSlot(data: CreateStationSlotDto): Promise<StationSlotEntity> {
    const [slot, created] = await StationSlot.findOrCreate({
      where: {
        station_id: data.station_id,
        slot_id: data.slot_id,
      },
      defaults: data,
    });

    if (!created) {
      await slot.update(data);
    }

    return StationSlotEntity.fromObject(slot);
  }

  async createOrUpdateBattery(data: CreateBatteryDto): Promise<BatteryEntity> {
    const [battery, created] = await Battery.findOrCreate({
      where: {
        serial_number: data.serial_number,
      },
      defaults: data,
    });

    if (!created) {
      await battery.update(data);
    }

    return BatteryEntity.fromObject(battery);
  }

  async findAll(): Promise<StationEntity[]> {
    const stations = await Station.findAll({
      attributes: [
        "status",
        "total_slots",
        "device_id",
        "qr_code_number",
        "device_address",
        "last_heartbeat",
        [
          Sequelize.literal(`
            CAST((
              SELECT COUNT(*) 
              FROM station_slots AS slot
              INNER JOIN stations ON slot.station_id = stations.id
              WHERE 
                slot.station_id = stations.id AND
                slot.charging_status = ${SlotOccupancyStatus.OCCUPIED} AND
                slot.occupancy_status = ${SlotOccupancyStatus.FREE} AND
                slot.lock_status = ${SlotLockStatus.FULLY_CLOSED} AND
                slot.disable_status = ${SlotDisableStatus.ENABLED}
            ) AS INTEGER)
          `),
          "empty_slots",
        ],
        [
          Sequelize.literal(`
            CAST((
              SELECT COUNT(*) 
              FROM station_slots AS slot
              LEFT JOIN batteries AS battery ON slot.battery_id = battery.id
              WHERE 
                slot.station_id = "Station".id AND
                slot.occupancy_status = ${SlotOccupancyStatus.FREE} AND
                slot.lock_status = ${SlotLockStatus.FULLY_CLOSED} AND
                slot.disable_status = ${SlotDisableStatus.ENABLED} AND
                battery.id IS NOT NULL AND
                battery.charge_percentage >= 80
            ) AS INTEGER)
          `),
          "available_slots",
        ],
      ],
      include: [
        {
          as: "slots",
          attributes: [
            "id",
            [
              Sequelize.literal(`
                CASE charging_status
                  WHEN ${SlotChargingStatus.CHARGING_OFF} THEN 'Carga desactivada'
                  WHEN ${SlotChargingStatus.CHARGING_ON} THEN 'Carga activada'
                  WHEN ${SlotChargingStatus.CHARGING_ERROR} THEN 'Error de carga'
                  ELSE 'Desconocido'
                END
              `),
              "charging_status",
            ],
            [
              Sequelize.literal(`
                CASE occupancy_status
                  WHEN ${SlotOccupancyStatus.OCCUPIED} THEN 'Ocupado'
                  WHEN ${SlotOccupancyStatus.FREE} THEN 'Libre'
                  ELSE 'Desconocido'
                END
              `),
              "occupancy_status",
            ],
            [
              Sequelize.literal(`
                CASE "slots".lock_status
                  WHEN ${SlotLockStatus.NOT_FULLY_CLOSED} THEN 'No completamente cerrado'
                  WHEN ${SlotLockStatus.FULLY_CLOSED} THEN 'Completamente cerrado'
                  ELSE 'Desconocido'
                END
              `),
              "lock_status",
            ],
            [
              Sequelize.literal(`
                CASE disable_status
                  WHEN ${SlotDisableStatus.ENABLED} THEN 'Habilitado'
                  WHEN ${SlotDisableStatus.DISABLED} THEN 'Deshabilitado'
                  WHEN ${SlotDisableStatus.LOWEST_PRIORITY} THEN 'Prioridad más baja'
                  WHEN ${SlotDisableStatus.BRAND_MISMATCH} THEN 'Banco no compatible'
                  ELSE 'Desconocido'
                END
              `),
              "disable_status",
            ],
            [
              Sequelize.literal(`
                CASE "slots".status
                  WHEN ${SlotStatus.EMPTY} THEN 'Ranura vacía'
                  WHEN ${SlotStatus.NORMAL_DISCHARGING_OR_STANDBY} THEN 'Normal, descargando o en espera'
                  WHEN ${SlotStatus.NORMAL_CHARGING} THEN 'Normal, cargando'
                  WHEN ${SlotStatus.NORMAL_FULLY_CHARGED} THEN 'Normal, completamente cargada'
                  WHEN ${SlotStatus.ERROR_OVERVOLTAGE_PROTECTION} THEN 'Error de protección contra sobretensión'
                  WHEN ${SlotStatus.ERROR_TEMPERATURE_PROTECTION} THEN 'Error de protección de temperatura'
                  WHEN ${SlotStatus.ERROR_CABLE_ISSUE} THEN 'Error de cable'
                  ELSE 'Estado desconocido'
                END
              `),
              "status",
            ],
            "slot_id",
            "last_updated",
          ],
          include: [
            {
              as: "battery",
              attributes: [
                "id",
                "serial_number",
                "charge_percentage",
                "is_fast_charging",
                [
                  Sequelize.literal(`
                    CASE occupancy_status
                      WHEN ${BatteryReturnStatus.BRAND_MISMATCH_ISOLATION} THEN 'Banco de energía no compatible'
                      WHEN ${BatteryReturnStatus.LAST_EJECTION_FAILED} THEN 'La última expulsión falló para esta ranura, bloqueo anormal'
                      WHEN ${BatteryReturnStatus.NOT_RETURNED_PROPERLY} THEN 'El banco de energía no se devolvió correctamente'
                      WHEN ${BatteryReturnStatus.RETURNED_BUT_LOCK_NOT_IN_POSITION} THEN 'El banco de energía fue devuelto, pero el bloqueo no está en su posición'
                      WHEN ${BatteryReturnStatus.RETURNED_SUCCESSFULLY} THEN 'El banco de energía se devolvió correctamente'
                      ELSE 'Desconocido'
                    END
                  `),
                  "return_status",
                ],
                [
                  Sequelize.literal(`
                    CASE 
                      WHEN cycle_count < 300 THEN 'Excelente'
                      WHEN cycle_count BETWEEN 300 AND 499 THEN 'Buena'
                      WHEN cycle_count BETWEEN 500 AND 799 THEN 'Regular'
                      WHEN cycle_count >= 800 THEN 'Mala'
                      ELSE 'Desconocida'
                    END
                  `),
                  "battery_health",
                ],
                [
                  Sequelize.literal(`
                    CASE line_status
                      WHEN 0 THEN 'Disponible'
                      WHEN 1 THEN 'Ocupada'
                      ELSE 'Desconocido'
                    END
                  `),
                  "battery_status",
                ],
              ],
              model: Battery,
            },
          ],
          model: StationSlot,
          order: [["slot_id", "ASC"]],
        },
        {
          as: "location",
          attributes: ["name", "address", "location", "city", "location_type", "opening_hours", "status"],
          model: StationLocation,
        },
      ],
    });

    return stations.map((stations) => StationEntity.fromObject(stations.dataValues));
  }

  async findById(id: number): Promise<StationEntity | null> {
    const station = await Station.findOne({
      attributes: [
        "id",
        "status",
        "total_slots",
        "device_id",
        "qr_code_number",
        "device_address",
        [
          Sequelize.literal(`
            CAST((
              SELECT COUNT(*) 
              FROM station_slots AS slot
              INNER JOIN stations ON slot.station_id = stations.id
              WHERE 
                slot.station_id = stations.id AND
                slot.charging_status = ${SlotOccupancyStatus.OCCUPIED} AND
                slot.occupancy_status = ${SlotOccupancyStatus.FREE} AND
                slot.lock_status = ${SlotLockStatus.FULLY_CLOSED} AND
                slot.disable_status = ${SlotDisableStatus.ENABLED}
            ) AS INTEGER)
          `),
          "available_slots",
        ],
      ],
      include: [
        {
          as: "slots",
          attributes: [
            "id",
            "charging_status",
            "occupancy_status",
            "lock_status",
            "disable_status",
            "status",
            "slot_id",
            "last_updated",
          ],
          model: StationSlot,
        },
      ],
      where: { id },
    });

    return station ? StationEntity.fromObject(station) : null;
  }

  async findByDeviceId(device_id: string): Promise<StationEntity | null> {
    const station = await Station.findOne({
      attributes: [
        "id",
        "status",
        "total_slots",
        "device_id",
        "qr_code_number",
        "device_address",
        "last_heartbeat",
        [
          Sequelize.literal(`
            CAST((
              SELECT COUNT(*) 
              FROM station_slots AS slot
              INNER JOIN stations ON slot.station_id = stations.id
              WHERE 
                slot.station_id = stations.id AND
                slot.charging_status = ${SlotOccupancyStatus.OCCUPIED} AND
                slot.occupancy_status = ${SlotOccupancyStatus.FREE} AND
                slot.lock_status = ${SlotLockStatus.FULLY_CLOSED} AND
                slot.disable_status = ${SlotDisableStatus.ENABLED}
            ) AS INTEGER)
          `),
          "empty_slots",
        ],
        [
          Sequelize.literal(`
            CAST((
              SELECT COUNT(*) 
              FROM station_slots AS slot
              LEFT JOIN batteries AS battery ON slot.battery_id = battery.id
              WHERE 
                slot.station_id = "Station".id AND
                slot.occupancy_status = ${SlotOccupancyStatus.FREE} AND
                slot.lock_status = ${SlotLockStatus.FULLY_CLOSED} AND
                slot.disable_status = ${SlotDisableStatus.ENABLED} AND
                battery.id IS NOT NULL AND
                battery.charge_percentage >= 80
            ) AS INTEGER)
          `),
          "available_slots",
        ],
      ],
      include: [
        {
          as: "slots",
          attributes: [
            "id",
            "charging_status",
            "occupancy_status",
            "lock_status",
            "disable_status",
            "status",
            "slot_id",
            "last_updated",
          ],
          include: [
            {
              as: "battery",
              attributes: ["id", "serial_number", "charge_percentage", "is_fast_charging"],
              model: Battery,
            },
          ],
          model: StationSlot,
        },
        {
          as: "location",
          attributes: ["id", "name", "address", "location", "city", "location_type", "opening_hours", "status"],
          model: StationLocation,
        },
      ],
      where: { device_id },
    });

    return station ? StationEntity.fromObject(station) : null;
  }

  async findBatteryBySerialNumber(serial_number: string): Promise<BatteryEntity | null> {
    const battery = await Battery.findOne({
      attributes: ["id", "serial_number"],
      include: [{ as: "current_station", attributes: ["id", "device_id"], model: Station }],
      where: { serial_number },
    });

    return battery ? BatteryEntity.fromObject(battery) : null;
  }

  async updateByDeviceId(device_id: string, data: Partial<CreateStationDto>): Promise<void> {
    await Station.update(data, { where: { device_id } });
  }

  async updateSlotByStationId(slot_id: number, station_id: number, data: Partial<CreateStationSlotDto>): Promise<void> {
    await StationSlot.update(data, { where: { slot_id, station_id } });
  }

  async updateBatteryBySlotAndStationId(
    slot_id: number,
    station_id: number,
    data: Partial<CreateBatteryDto>
  ): Promise<void> {
    await Battery.update(data, { where: { slot_id, station_id } });
  }
}
