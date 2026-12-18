const path = require('node:path');
require('dotenv').config({quiet: true, path: path.resolve(__dirname, '../../.env') });


const required = ['JWT_SECRET', 'DB_PASSWORD', 'JWT_REFRESH_SECRET'];
for (const key of required) {
    if (!process.env[key]) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
}


module.exports = {
    PORT: process.env.PORT || 3001,
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1d',
    JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '15d',
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
    REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
    NODE_ENV: process.env.NODE_ENV || 'development',
    db: {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 5432,
        name: process.env.DB_NAME || 'course_platform',
        user: process.env.DB_USER || 'postgres',
        password: String(process.env.DB_PASSWORD),
        dialect: process.env.DB_DIALECT || 'postgres',
        default_database: process.env.DB_DEFAULT_DATABASE || 'postgres',
    }
};