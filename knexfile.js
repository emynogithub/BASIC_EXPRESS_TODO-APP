import dotenv from "dotenv"

dotenv.config()

export default{

    development:{
        client:'pg',
        connection:{
            host: process.env.PG_HOST || 'localhost',
            port: process.env.PG_PORT || '5432',
            user: process.env.PG_USER || 'postgres',
            password:process.env.PG_PASSWORD || Emino101,
            database: process.env.PG_DB_NAME ,
        },
        searchPath:['knex', 'public'],
        pool:{
            min:0, max:10
        },
        migrations: {
            tableName:'migration',
            directory:'./src/db/migration',
            loadExtensions:['.mjs', '.js'],
        },
        seeds:{
            directory: './src/db/migration',
            loadExtensions: ['mjs'],
        }

    },


    production: {

        client:'pg',
        connection:{
            host: process.env.PG_HOST ,
            port: process.env.PG_PORT  || '5432',
            user: process.env.PG_USER,
            password: process.env.PG_PASSWORD,
            database: process.env.PG_DB_NAME || 'postgres'
          },
          searchPath: ['knex', 'public'],
          pool: {
            min: 0, max: 10
          },
          migrations: {
             tableName: 'migration',
             directory: './src/db/migrations',
             loadExtensions: ['.mjs']
          },

          seeds: {
             directory: './src/db/migrations',
             loadExtensions: ['.mjs']
          }
    }
}