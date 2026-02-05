import { DeviceDatasorceImpl } from "../../../features/device/infraestructure/datasources";
import { DeviceRepositoryImpl } from "../../../features/device/infraestructure/repositories";
import { DeviceHandler } from "../../../features/device/presentation/middlewares";
import { NotificationDatasourceImpl, NotificationRepositoryImpl } from "../../../features/notification/infraestructure";

export class DeviceAdapter {
  private authHandler: DeviceHandler;

  constructor() {
    const deviceDataSource = new DeviceDatasorceImpl();
    const deviceRepository = new DeviceRepositoryImpl(deviceDataSource);

    const notificationDatasource = new NotificationDatasourceImpl();
    const notificationRepository = new NotificationRepositoryImpl(notificationDatasource);

    this.authHandler = new DeviceHandler(deviceRepository, notificationRepository);
  }

  getHandler(): DeviceHandler {
    return this.authHandler;
  }
}

export const deviceAdapter = new DeviceAdapter().getHandler();
