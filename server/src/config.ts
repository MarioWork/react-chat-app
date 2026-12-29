export type Config = {
  streamApiKey: string;
  streamApiSecret: string;
  port: number;
  clientOrigin: string;
  databaseFile: string;
};

function readRequired(environment: NodeJS.ProcessEnv, name: string): string {
  const value = environment[name];
  if (!value) throw new Error(`${name} is missing. Copy .env.example to .env and fill it in.`);
  return value;
}

// `||` and not `??`: an empty line in the .env file means "use the default".
export function readConfig(environment: NodeJS.ProcessEnv): Config {
  return {
    streamApiKey: readRequired(environment, 'STREAM_API_KEY'),
    streamApiSecret: readRequired(environment, 'STREAM_API_SECRET'),
    port: Number(environment.PORT || 5000),
    clientOrigin: environment.CLIENT_ORIGIN || 'http://localhost:5173',
    databaseFile: environment.DATABASE_FILE || 'data/users.db',
  };
}
