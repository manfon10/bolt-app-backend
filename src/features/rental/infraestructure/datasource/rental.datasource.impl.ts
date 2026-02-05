import { Op, Sequelize } from "sequelize";

import { RentalStatus } from "../../../../shared/application/interfaces";

import PaymentCustomer from "../../../../shared/infraestructure/database/sequelize/models/payment-customer.model";
import PaymentMethod from "../../../../shared/infraestructure/database/sequelize/models/payment-method.model";
import Rental from "../../../../shared/infraestructure/database/sequelize/models/rental.model";
import User from "../../../../shared/infraestructure/database/sequelize/models/user.model";
import Battery from "../../../../shared/infraestructure/database/sequelize/models/battery.model";
import Station from "../../../../shared/infraestructure/database/sequelize/models/station.model";
import StationLocation from "../../../../shared/infraestructure/database/sequelize/models/station-location.model";
import Payment from "../../../../shared/infraestructure/database/sequelize/models/payment.model";

import { CreateRentalDto } from "../../application/dto";

import { OrderEntity, RentalEntity } from "../../domain/entities";
import { RentalDatasource } from "../../domain/datasources";

export class RentalDatasourceImpl implements RentalDatasource {
  async create(data: CreateRentalDto): Promise<RentalEntity> {
    const rental = await Rental.create(data);

    return RentalEntity.fromObject(rental);
  }

  async findActiveRental(user_id: number): Promise<RentalEntity | null> {
    const rental = await Rental.findOne({
      attributes: ["id"],
      where: { user_id, is_completed: false, status: RentalStatus.ACTIVE },
    });

    return rental ? RentalEntity.fromObject(rental) : null;
  }

  async findActiveByBatteryId(battery_id: number): Promise<RentalEntity | null> {
    const rental = await Rental.findOne({
      attributes: ["id", "start_time"],
      include: [
        {
          as: "user",
          attributes: ["id"],
          include: [
            {
              as: "payment_customers",
              attributes: ["customer_id", "provider"],
              model: PaymentCustomer,
            },
            {
              as: "payment_methods",
              attributes: ["id", "token", "provider", "is_default", "issuer"],
              model: PaymentMethod,
            },
          ],
          model: User,
        },
      ],
      where: { battery_id, is_completed: false },
    });

    return rental ? RentalEntity.fromObject(rental) : null;
  }

  async findOrderById(order_id: string): Promise<OrderEntity | null> {
    const rental = await Rental.findOne({
      attributes: [
        "status",
        "order_id",
        "start_slot",
        "end_slot",
        [
          Sequelize.literal(`
            2500 + 
            CASE 
              WHEN FLOOR(EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 60) <= 60 THEN 0
              WHEN FLOOR(EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 60) <= 120 THEN 2500
              ELSE 2500 + CEILING(
                (FLOOR(EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 60) - 120) / 60.0
              ) * 1000
            END
          `),
          "cost",
        ],
        [
          Sequelize.literal(`
            FLOOR(
              EXTRACT(EPOCH FROM (
                COALESCE(end_time, NOW()) - start_time
              )) / 60
            )::int
          `),
          "total_minutes",
        ],
        [Sequelize.literal(`TO_CHAR("start_time", 'YYYY-MM-DD HH24:MI')`), "start_time"],
        [Sequelize.literal(`TO_CHAR("end_time", 'YYYY-MM-DD HH24:MI')`), "end_time"],
        [
          Sequelize.literal(`
            ROUND(
              COALESCE(
                (
                  (EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 3600) 
                  * 0.012
                ),
                0
              )::numeric,
              4
            )
          `),
          "energy_delivered",
        ],
      ],
      include: [
        {
          as: "battery",
          attributes: ["serial_number"],
          model: Battery,
        },
        {
          as: "start_station",
          attributes: ["status"],
          include: [
            {
              as: "location",
              attributes: ["name", "address", "location", "city", "location_type"],
              model: StationLocation,
            },
          ],
          model: Station,
        },
        {
          as: "end_station",
          attributes: ["status"],
          include: [
            {
              as: "location",
              attributes: ["name", "address", "location", "city", "location_type"],
              model: StationLocation,
            },
          ],
          model: Station,
        },
        {
          as: "payments",
          attributes: ["id", "currency", "status", "payment_type", "amount"],
          include: [
            {
              as: "payment_method",
              attributes: ["last_four_digits", "issuer", "provider", "is_default"],
              model: PaymentMethod,
            },
          ],
          model: Payment,
        },
      ],
      where: { order_id },
    });

    return rental ? OrderEntity.fromObject(rental.dataValues) : null;
  }

  async findOrdersByUser(user_id: number): Promise<OrderEntity[]> {
    const rentals = await Rental.findAll({
      attributes: [
        "status",
        "order_id",
        "start_slot",
        "end_slot",
        [
          Sequelize.literal(`
            2500 + 
            CASE 
              WHEN FLOOR(EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 60) <= 60 THEN 0
              WHEN FLOOR(EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 60) <= 120 THEN 2500
              ELSE 2500 + CEILING(
                (FLOOR(EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 60) - 120) / 60.0
              ) * 1000
            END
          `),
          "cost",
        ],
        [
          Sequelize.literal(`
            FLOOR(
              EXTRACT(EPOCH FROM (
                COALESCE(end_time, NOW()) - start_time
              )) / 60
            )::int
          `),
          "total_minutes",
        ],
        [Sequelize.literal(`TO_CHAR("start_time", 'YYYY-MM-DD HH24:MI')`), "start_time"],
        [Sequelize.literal(`TO_CHAR("end_time", 'YYYY-MM-DD HH24:MI')`), "end_time"],
        [
          Sequelize.literal(`
            ROUND(
              COALESCE(
                (
                  (EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 3600) 
                  * 0.012
                ),
                0
              )::numeric,
              4
            )
          `),
          "energy_delivered",
        ],
      ],
      include: [
        {
          as: "battery",
          attributes: ["serial_number"],
          model: Battery,
        },
        {
          as: "start_station",
          attributes: ["status"],
          include: [
            {
              as: "location",
              attributes: ["name", "address", "location", "city", "location_type"],
              model: StationLocation,
            },
          ],
          model: Station,
        },
        {
          as: "end_station",
          attributes: ["status"],
          include: [
            {
              as: "location",
              attributes: ["name", "address", "location", "city", "location_type"],
              model: StationLocation,
            },
          ],
          model: Station,
        },
        {
          as: "payments",
          attributes: ["currency", "status", "payment_type", "amount"],
          include: [
            {
              as: "payment_method",
              attributes: ["last_four_digits", "issuer", "provider", "is_default"],
              model: PaymentMethod,
            },
          ],
          model: Payment,
        },
      ],
      where: { user_id },
    });

    return rentals.map((r) => OrderEntity.fromObject(r.dataValues));
  }

  async findOrderActiveByUser(user_id: number): Promise<OrderEntity | null> {
    const rental = await Rental.findOne({
      attributes: [
        "status",
        "order_id",
        "start_time",
        "end_time",
        [
          Sequelize.literal(`
            FLOOR(
              EXTRACT(EPOCH FROM (
                COALESCE(end_time, NOW()) - start_time
              )) / 60
            )::int
          `),
          "total_minutes",
        ],
        [
          Sequelize.literal(`
            2500 + 
            CASE 
              WHEN FLOOR(EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 60) <= 60 THEN 0
              WHEN FLOOR(EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 60) <= 120 THEN 2500
              ELSE 2500 + CEILING(
                (FLOOR(EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 60) - 120) / 60.0
              ) * 1000
            END
          `),
          "cost",
        ],
        [
          Sequelize.literal(`
            ROUND(
              COALESCE(
                (
                  (EXTRACT(EPOCH FROM (COALESCE(end_time, NOW()) - start_time)) / 3600) 
                  * 0.012  -- potencia promedio en kW (ejemplo)
                ),
                0
              )::numeric,
              4
            )
          `),
          "energy_delivered",
        ],
      ],
      include: [
        {
          as: "start_station",
          attributes: ["status"],
          include: [
            {
              as: "location",
              attributes: ["name"],
              model: StationLocation,
            },
          ],
          model: Station,
        },
      ],
      where: { user_id, is_completed: false },
    });

    return rental ? OrderEntity.fromObject(rental.dataValues) : null;
  }

  async hasActiveRental(user_id: number): Promise<boolean> {
    const rental = await Rental.findOne({
      where: {
        user_id,
        [Op.or]: [
          { status: RentalStatus.ACTIVE },
          { status: RentalStatus.IN_PROGRESS },
          { status: RentalStatus.PENDING },
        ],
        is_completed: false,
      },
    });

    return rental !== null;
  }

  async updateByOrderId(order_id: string, data: Partial<CreateRentalDto>): Promise<void> {
    await Rental.update(data, { where: { order_id } });
  }

  async updateByBatteryId(battery_id: number, data: Partial<CreateRentalDto>): Promise<void> {
    await Rental.update(data, { where: { battery_id, is_completed: false } });
  }
}
