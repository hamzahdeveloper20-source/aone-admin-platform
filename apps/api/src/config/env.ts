import 'dotenv/config';

function requireEnv(key: string, fallback?: string): string {
  const value = process.env[key] ?? fallback;
  if (!value) throw new Error(`Missing required env: ${key}`);
  return value;
}

export const config = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 3001),
  databaseUrl: requireEnv('DATABASE_URL'),
  jwt: {
    secret: requireEnv('JWT_SECRET'),
    refreshSecret: requireEnv('JWT_REFRESH_SECRET'),
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN ?? '15m',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '7d',
  },
  corsOrigin: requireEnv('CORS_ORIGIN', 'http://localhost:5173'),
  bcryptRounds: 12,
  seed: {
    email: process.env.SEED_EMAIL ?? 'admin@aone.local',
    password: process.env.SEED_PASSWORD ?? 'Admin@12345',
    name: process.env.SEED_NAME ?? 'Super Admin',
  },
} as const;

export const isProduction = config.nodeEnv === 'production';
