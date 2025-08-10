

export default () => ({
    port: parseInt(process.env.PORT ?? '3000', 10),

    database: {
    port: parseInt(process.env.DATABASE_PORT ?? '5432', 10)
    }

});
