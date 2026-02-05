import { AppRoutes } from "./routes";

import { Server } from "./server";

import { envs } from "./shared/infraestructure/config";
import { SequelizeDatabase } from "./shared/infraestructure/database/sequelize/sequelize";
import {
  initializeMessaging,
  setupRabbitMQTopology,
  startCommandConsumer,
} from "./shared/infraestructure/messaging/rabbitmq";

const main = async () => {
  const database = envs.DB_NAME;
  const username = envs.DB_USER;
  const password = envs.DB_PASSWORD;
  const host = envs.DB_HOST;
  const port = envs.DB_PORT;

  await SequelizeDatabase.connect({ database, password, username, host, port });

  await initializeMessaging();

  const channel = await setupRabbitMQTopology();

  if (!channel) {
    throw new Error("Failed to set up RabbitMQ topology: channel is undefined.");
  }

  await startCommandConsumer(channel);

  const server = new Server({
    port: envs.PORT || 3000,
    routes: AppRoutes.routes,
  });

  server.start();
};

main();
