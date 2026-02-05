import { logger } from "../../../../shared/infraestructure/config";

import { MessagingService } from "./messaging.service";

export class StationMessagingService {
  private messagingService: MessagingService;

  constructor() {
    this.messagingService = new MessagingService();
  }

  // Métodos para publicar comandos a las estaciones
  async sendCommandToStation(stationId: string, command: string): Promise<boolean> {
    try {
      const routingKey = `.station.${stationId}.user.get`;

      return await this.messagingService.publisher.publishToExchange("amq.topic", routingKey, command);
    } catch (error: any) {
      logger.error(`Error sending command to station ${stationId}: ${error.message}`);

      throw error;
    }
  }

  // Suscribirse a eventos de las estaciones
  async subscribeToStationEvents(handler: (event: string) => Promise<void>): Promise<string> {
    return this.messagingService.consumer
      .subscribeToExchange("amq.topic", ".station.*.user.update", async (content) => {
        try {
          const event = content;

          await handler(event);
        } catch (error: any) {
          logger.error(`Error processing station event: ${error.message}`);

          throw error;
        }
      })
      .then((result) => result.consumerTag);
  }

  // Suscribirse a eventos de una estación específica
  async subscribeToSpecificStationEvents(
    stationId: string,
    handler: (event: string) => Promise<void>
  ): Promise<string> {
    return this.messagingService.consumer
      .subscribeToExchange("amq.topic", `.station.${stationId}.user.update`, async (content) => {
        try {
          const event = content;

          await handler(event);
        } catch (error: any) {
          logger.error(`Error processing event for station ${stationId}: ${error.message}`);

          throw error;
        }
      })
      .then((result) => result.consumerTag);
  }

  public async cancelSubscription(consumerTag: string): Promise<void> {
    return this.messagingService.consumer.cancelConsumer(consumerTag);
  }
}
