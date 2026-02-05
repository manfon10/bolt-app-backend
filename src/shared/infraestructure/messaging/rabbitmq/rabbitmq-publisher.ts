import { Channel } from "amqplib";

import { RabbitMQConnection } from "./rabbitmq-connection";

import { logger } from "../../config";

export class MessagePublisher {
  private connection: RabbitMQConnection;

  constructor() {
    this.connection = RabbitMQConnection.getInstance();
  }

  public async publishToExchange(
    exchange: string,
    routingKey: string,
    message: string,
    options: any = {}
  ): Promise<boolean> {
    try {
      const channel: Channel = await this.connection.getChannel();

      // Asegurarse de que el exchange existe
      await channel.assertExchange(exchange, "topic", { durable: true });

      // Publicar el mensaje
      const messageBuffer = Buffer.from(message);

      const published = channel.publish(exchange, routingKey, messageBuffer, {
        persistent: true, // Mensajes persistentes que sobreviven reinicios
        contentType: "text/plain",
        ...options,
      });

      if (published) {
        logger.info(`Message published to exchange ${exchange} with routing key ${routingKey}`);
      } else {
        logger.warn(`Failed to publish message to exchange ${exchange} with routing key ${routingKey}`);
      }

      return published;
    } catch (error: any) {
      logger.error(`Error publishing message: ${error.message}`);
      throw error;
    }
  }

  public async publishToQueue(queue: string, message: any, options: any = {}): Promise<boolean> {
    try {
      const channel: Channel = await this.connection.getChannel();

      // Asegurarse de que la cola existe
      await channel.assertQueue(queue, { durable: true });

      // Publicar el mensaje
      const messageBuffer = Buffer.from(JSON.stringify(message));

      const sent = channel.sendToQueue(queue, messageBuffer, {
        persistent: true, // Mensajes persistentes que sobreviven reinicios
        contentType: "text/plain",
        ...options,
      });

      if (sent) {
        logger.info(`Message sent to queue ${queue}`);
      } else {
        logger.warn(`Failed to send message to queue ${queue}`);
      }

      return sent;
    } catch (error: any) {
      logger.error(`Error sending message to queue: ${error.message}`);
      throw error;
    }
  }
}
