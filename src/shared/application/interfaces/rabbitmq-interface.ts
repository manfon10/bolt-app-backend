export interface IRabbitMQPublisher {
  publish(routingKey: string, message: any, options?: any): Promise<boolean>;
}

export interface IRabbitMQConsumer {
  subscribe(callback: (message: any) => Promise<void>): Promise<string>;
  unsubscribe(consumerTag: string): Promise<void>;
}
