import amqp, { Channel, ChannelModel } from "amqplib";

import { envs, logger } from "../../config";
import { AppError } from "../../../domain/errors";

export class RabbitMQConnection {
  private static instance: RabbitMQConnection;
  private connection: ChannelModel | null = null;
  private channel: Channel | null = null;
  private reconnectAttempts: number = 0;
  private readonly maxReconnectAttempts: number = 5;
  private readonly reconnectDelay: number = 5000;

  private constructor() {}

  public static getInstance(): RabbitMQConnection {
    if (!RabbitMQConnection.instance) {
      RabbitMQConnection.instance = new RabbitMQConnection();
    }

    return RabbitMQConnection.instance;
  }

  public async connect(): Promise<void> {
    if (this.connection && this.channel) {
      logger.info("RabbitMQ already connected.");

      return;
    }

    try {
      const url = `amqp://${envs.RABBITMQ_USER}:${envs.RABBITMQ_PASSWORD}@${envs.RABBITMQ_HOST}:${envs.RABBITMQ_PORT}${envs.RABBITMQ_VHOST}`;

      this.connection = await amqp.connect(url, {
        heartbeat: 60,
        timeout: 30000,
      });

      this.connection.on("error", this.handleConnectionError.bind(this));
      this.connection.on("close", this.handleConnectionClosed.bind(this));

      this.channel = await this.connection.createChannel();

      this.channel.on("error", this.handleChannelError.bind(this));
      this.channel.on("close", this.handleChannelClosed.bind(this));

      logger.info("Connected to RabbitMQ");

      this.reconnectAttempts = 0;
    } catch (error) {
      logger.error("Failed to connect to RabbitMQ:", error);

      this.handleReconnect();
    }
  }

  private handleConnectionError(error: Error): void {
    logger.error(`RabbitMQ connection error: ${error.message}`);

    this.handleReconnect();
  }

  private handleConnectionClosed(): void {
    logger.warn("RabbitMQ connection closed");

    this.connection = null;

    this.channel = null;

    this.handleReconnect();
  }

  private handleChannelError(error: Error): void {
    logger.error(`RabbitMQ channel error: ${error.message}`);
  }

  private handleChannelClosed(): void {
    logger.warn("RabbitMQ channel closed");

    this.channel = null;

    if (this.connection && this.connection.connection) {
      this.createChannel();
    }
  }

  private async createChannel(): Promise<void> {
    try {
      if (!this.connection) {
        await this.connect();

        return;
      }

      this.channel = await this.connection.createChannel();

      this.channel.on("error", this.handleChannelError.bind(this));
      this.channel.on("close", this.handleChannelClosed.bind(this));

      logger.info("RabbitMQ channel recreated successfully");
    } catch (error) {
      logger.error(`Failed to create RabbitMQ channel: ${(error as Error).message}`);

      this.handleReconnect();
    }
  }

  private handleReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      logger.error(`Maximum reconnection attempts (${this.maxReconnectAttempts}) reached`);

      return;
    }

    this.reconnectAttempts++;

    const delay = this.reconnectDelay * this.reconnectAttempts;

    logger.info(
      `Attempting to reconnect to RabbitMQ in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`
    );

    setTimeout(() => {
      this.connect();
    }, delay);
  }

  public getChannel(): Channel {
    if (!this.channel) {
      throw AppError.internalServer("Channel not initialized. Call connect first.");
    }

    return this.channel;
  }

  public async close(): Promise<void> {
    try {
      if (this.channel) {
        await this.channel.close();

        this.channel = null;
      }

      if (this.connection) {
        await this.connection.close();

        this.connection = null;
      }

      logger.info("RabbitMQ connection closed.");
    } catch (error) {
      logger.error("Error closing RabbitMQ connection:", error);

      throw AppError.internalServer(error instanceof Error ? error.message : "Unknown error");
    }
  }
}
