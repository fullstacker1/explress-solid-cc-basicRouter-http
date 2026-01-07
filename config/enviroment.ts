import 'dotenv/config';
import { get } from 'env-var';

/**
 * Environment configuration
 * This file centralizes all environment variable access
 */

export const environment = {
    //server configuration
    PORT: get('PORT').required().asPortNumber(),

    //database configuration
    mongoUri: get('MONGO_URI').required().asString(),
    mongoDbName: get('MONGO_DB_NAME').required().asString(),

    //session secret
    sessionSecret: get('SESSION_SECRET').required().asString(),

    //google oauth
    googleClientId: get('GOOGLE_CLIENT_ID').required().asString(),
    googleClientSecret: get('GOOGLE_CLIENT_SECRET').required().asString(),
    googleCallbackUrl: get('GOOGLE_CALLBACK_URL').required().asString(),

    //jwt secret
    jwtSecret: get('JWT_SECRET').required().asString(),

    //application enviroment
    nodeEnv: get('NODE_ENV').default('development').asString(),

} as const;

export function validateEnviroment(): void {
    const requiredVars = [
        'PORT',
        'MONGO_URI',
        'MONGO_DB_NAME',
        'SESSION_SECRET',
        'GOOGLE_CLIENT_ID',
        'GOOGLE_CLIENT_SECRET',
        'GOOGLE_CALLBACK_URL',
        'JWT_SECRET',
    ];

    const missingVars = requiredVars.filter(varName => !process.env[varName]);

    if (missingVars.length > 0) {
        throw new Error(`Missing required environment variables: ${missingVars.join(', ')}`);
    }

}

/**
 * Gets environment-specific configuration
 */
export function getEnvironmentConfig() {
  const isDevelopment = environment.nodeEnv === 'development';
  const isProduction = environment.nodeEnv === 'production';
  
  return {
    isDevelopment,
    isProduction,
    shouldLog: isDevelopment,
    enableCors: isDevelopment,
    enableHttps: isProduction
  };
}
