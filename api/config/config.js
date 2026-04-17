var config = {
  NODE_ENV: process.env.NODE_ENV,
  APP_NAME: process.env.APP_NAME,
  PORT: process.env.PORT,

  // Other Config
  SERVER_PATH: process.env.SERVER_PATH,
  SERVER_API_PATH: process.env.SERVER_API_PATH,
  IS_RUN_SEED: process.env.IS_RUN_SEED,
  JWT_SECRET: process.env.JWT_SECRET,
  SESSION_TIME: process.env.SESSION_TIME,
  REFRESH_BEFORE_TIME: process.env.REFRESH_BEFORE_TIME,

  TIMEZONE: process.env.TIMEZONE,

  // Email Config
  EMAIL_SERVICE: process.env.EMAIL_SERVICE,
  EMAIL_PORT: process.env.EMAIL_PORT,
  EMAIL_USERNAME: process.env.EMAIL_USERNAME,
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD,
  EMAIL_FROM_NAME: process.env.EMAIL_FROM_NAME,
  EMAIL_FROM_ADDRESS: process.env.EMAIL_FROM_ADDRESS,
};

/** DATABASE */
config.db = {
  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT,
  DB_USER: process.env.DB_USER,
  DB_PASS: process.env.DB_PASS,
  DB_NAME: process.env.DB_NAME,
  dialect: "mysql",

  // pool is optional, it will be used for Sequelize connection pool configuration
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
};

module.exports = config;
