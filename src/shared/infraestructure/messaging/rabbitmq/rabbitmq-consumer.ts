import { Channel, ConsumeMessage } from "amqplib";

import { RabbitMQConnection } from "./rabbitmq-connection";

import { logger } from "../../config";

export type MessageHandler = (content: any, msg: ConsumeMessage) => Promise<void>;

export class MessageConsumer {
  private connection: RabbitMQConnection;

  constructor() {
    this.connection = RabbitMQConnection.getInstance();
  }

  public async subscribeToQueue(queue: string, handler: MessageHandler, options: any = {}): Promise<string> {
    try {
      const channel: Channel = await this.connection.getChannel();

      // Asegurarse de que la cola existe
      await channel.assertQueue(queue, { durable: true });

      // Configurar el consumo
      const { consumerTag } = await channel.consume(
        queue,
        async (msg) => {
          if (!msg) return;

          try {
            const content = JSON.parse(msg.content.toString());

            await handler(content, msg);

            channel.ack(msg);
          } catch (error: any) {
            logger.error(`Error processing message from queue ${queue}: ${error.message}`);

            // Decidir si rechazar el mensaje y ponerlo de nuevo en la cola
            // o descartarlo definitivamente
            if (error.retryable === false) {
              channel.nack(msg, false, false);

              logger.warn(`Message discarded from queue ${queue}`);
            } else {
              // Devolvemos el mensaje a la cola para reprocesamiento
              channel.nack(msg, false, true);

              logger.info(`Message returned to queue ${queue} for retry`);
            }
          }
        },
        {
          noAck: false, // Requerimos ACK explícito
          ...options,
        }
      );

      logger.info(`Subscribed to queue ${queue} with consumer tag ${consumerTag}`);

      return consumerTag;
    } catch (error: any) {
      logger.error(`Error subscribing to queue ${queue}: ${error.message}`);

      throw error;
    }
  }

  public async subscribeToExchange(
    exchange: string,
    routingKey: string,
    handler: MessageHandler,
    options: any = {}
  ): Promise<{ queueName: string; consumerTag: string }> {
    try {
      const channel: Channel = await this.connection.getChannel();

      // Asegurarse de que el exchange existe
      await channel.assertExchange(exchange, "topic", { durable: true });

      // Crear una cola exclusiva para este consumidor
      const { queue } = await channel.assertQueue("", {
        exclusive: true,
        autoDelete: true,
      });

      // Vincular la cola al exchange con el routing key
      await channel.bindQueue(queue, exchange, routingKey);

      // Configurar el consumo
      const { consumerTag } = await channel.consume(
        queue,
        async (msg) => {
          if (!msg) return;

          try {
            const content = msg.content.toString();

            await handler(content, msg);

            channel.ack(msg);
          } catch (error: any) {
            logger.error(`Error processing message from exchange ${exchange}: ${error.message}`);

            if (error.retryable === false) {
              channel.nack(msg, false, false);

              logger.warn(`Message discarded from exchange ${exchange}`);
            } else {
              channel.nack(msg, false, true);

              logger.info(`Message returned to exchange ${exchange} for retry`);
            }
          }
        },
        {
          noAck: false,
          ...options,
        }
      );

      logger.info(
        `Subscribed to exchange ${exchange} with routing key ${routingKey} (queue: ${queue}, consumer tag: ${consumerTag})`
      );

      return { queueName: queue, consumerTag };
    } catch (error: any) {
      logger.error(`Error subscribing to exchange ${exchange}: ${error.message}`);

      throw error;
    }
  }

  public async cancelConsumer(consumerTag: string): Promise<void> {
    try {
      const channel: Channel = await this.connection.getChannel();

      await channel.cancel(consumerTag);

      logger.info(`Consumer with tag ${consumerTag} cancelled`);
    } catch (error: any) {
      logger.error(`Error cancelling consumer ${consumerTag}: ${error.message}`);
      throw error;
    }
  }
}
