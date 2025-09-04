export default () => ({
  port: parseInt(process.env.PORT ?? '3000', 10),
  JWTSecret: process.env.JWT_SECRET,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  R2_ACCOUNT_ID: process.env.R2_ACCOUNT_ID,
  R2_ACCESS_KEY_ID: process.env.R2_ACCESS_KEY_ID,
  R2_SECRET_ACCESS_KEY: process.env.R2_SECRET_ACCESS_KEY,
  R2_BUCKET_NAME: process.env.R2_BUCKET_NAME,
  R2_ENDPOINT: process.env.R2_END_POINT,
  R2_PUBLIC_URL: process.env.R2_PUBLIC_URL,
  database: {
    port: parseInt(process.env.DATABASE_PORT ?? '5432', 10),
  },
});
