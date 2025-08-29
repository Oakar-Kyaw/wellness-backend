export default () => ({
  port: parseInt(process.env.PORT ?? '3000', 10),
  JWTSecret: process.env.JWT_SECRET,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  database: {
    port: parseInt(process.env.DATABASE_PORT ?? '5432', 10),
  },
});
