import { MessagePublisher, MessageConsumer } from "../../../../shared/infraestructure/messaging/rabbitmq";
import { MessageHandler } from "../../../../shared/infraestructure/messaging/rabbitmq/rabbitmq-consumer";

export class MessagingService {
  public publisher: MessagePublisher;
  public consumer: MessageConsumer;

  constructor() {
    this.publisher = new MessagePublisher();
    this.consumer = new MessageConsumer();
  }

  public async publishEvent(exchange: string, routingKey: string, command: string): Promise<boolean> {
    return this.publisher.publishToExchange(exchange, routingKey, command);
  }

  public async subscribeToEvent(exchange: string, routingKey: string, handler: MessageHandler): Promise<string> {
    const { consumerTag } = await this.consumer.subscribeToExchange(exchange, routingKey, handler);

    return consumerTag;
  }

  public async cancelSubscription(consumerTag: string): Promise<void> {
    return this.consumer.cancelConsumer(consumerTag);
  }
}
