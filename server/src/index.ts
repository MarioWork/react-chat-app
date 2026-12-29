import { StreamClient } from '@stream-io/node-sdk';
import { createApp } from './app.ts';
import { readConfig } from './config.ts';
import { createUserStore } from './users/userStore.ts';

const config = readConfig(process.env);

const app = createApp({
  streamClient: new StreamClient(config.streamApiKey, config.streamApiSecret),
  userStore: createUserStore(config.databaseFile),
  clientOrigin: config.clientOrigin,
});

app.listen(config.port, (error) => {
  if (error) throw error;
  console.log(`Server running on port ${config.port}`);
});
