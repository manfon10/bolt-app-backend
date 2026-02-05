import { UserEntity } from "../../../user/domain/entities";

export class RentalEntity {
  constructor(public id: number, public start_time: Date, public order_id: string, public user: UserEntity) {}

  static fromObject(object: { [key: string]: any }): RentalEntity {
    const { id, start_time, order_id, user } = object;

    return new RentalEntity(id, start_time, order_id, user);
  }
}
