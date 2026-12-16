/**
 * Read server settings in one place. Node loads apps/api/.env through the
 * npm start/dev commands before this module runs.
 */
export function readEnvironment(env = process.env) {
  const port = Number(env.PORT ?? 3001);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }

  return {
    port,
    isProduction: env.NODE_ENV === 'production',
  };
}
