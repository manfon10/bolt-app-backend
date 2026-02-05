import { Channel } from "amqplib";

import { envs, logger } from "../../config";

import { Provider } from "../../../application/interfaces";

import { PaymentProviderFactory } from "../../../../features/payment/application/factory";
import { PaymentDatasourceImpl } from "../../../../features/payment/infraestructure/datasources";
import { PaymentRepositoryImpl } from "../../../../features/payment/infraestructure/repositories";

import { RentalDatasourceImpl } from "../../../../features/rental/infraestructure/datasource";
import { RentalRepositoryImpl } from "../../../../features/rental/infraestructure/repository";

import { StationDatasourceImpl } from "../../../../features/station/infraestructure/datasources";
import { StationRepositoryImpl } from "../../../../features/station/infraestructure/repositories";
import { StationMessagingService, StationHandlerService } from "../../../../features/station/infraestructure/services";

import { RabbitMQConnection } from "./rabbitmq-connection";

export const initializeMessaging = async () => {
  await RabbitMQConnection.getInstance().connect();
};

export const setupRabbitMQTopology = async () => {
  try {
    const connection = RabbitMQConnection.getInstance();

    const channel = connection.getChannel();

    // Device subscription topic: /[ProductKey]/[DeviceName]/user/get
    // Device publishing topic: /[ProductKey]/[DeviceName]/user/update

    await Promise.all([
      // Exchange de comandos de estaciones
      // Se utiliza para enviar comandos a estaciones específicas
      channel.assertExchange("stations", "topic", { durable: true }),
    ]);

    logger.info("RabbitMQ topology setup complete");

    return channel;
  } catch (error: any) {
    logger.error(`Failed to setup RabbitMQ topology: ${error.message}`);
  }
};

export const startCommandConsumer = async (channel: Channel) => {
  const { queue } = await channel.assertQueue("", { exclusive: true, autoDelete: true });

  await Promise.all([
    // Eventos generales de estaciones
    channel.bindQueue(queue, "amq.topic", ".station.*.user.update"),
  ]);

  const stationDatasource = new StationDatasourceImpl();
  const stationRepository = new StationRepositoryImpl(stationDatasource);

  const rentalDatasource = new RentalDatasourceImpl();
  const rentalRepository = new RentalRepositoryImpl(rentalDatasource);

  const paymentDatasource = new PaymentDatasourceImpl();
  const paymentRepository = new PaymentRepositoryImpl(paymentDatasource);

  const stationMessaging = new StationMessagingService();

  const paymentProvider = PaymentProviderFactory.getProvider(envs.PAYMENT_PROVIDER as Provider);

  const stationHandler = new StationHandlerService(
    stationRepository,
    rentalRepository,
    paymentRepository,
    stationMessaging,
    paymentProvider
  );

  await channel.consume(queue, async (message) => {
    if (!message) return;

    try {
      const content = message.content.toString();
      const routingKey = message.fields.routingKey;

      await stationHandler.handleEvent(content, routingKey);

      // logger.info(`Received event [${routingKey}]: ${JSON.stringify(content)}`);

      channel.ack(message);
    } catch (error: any) {
      console.log(error);

      logger.error(`Error processing message: ${error.message}`);

      channel.nack(message, false, true);
    }
  });
};
