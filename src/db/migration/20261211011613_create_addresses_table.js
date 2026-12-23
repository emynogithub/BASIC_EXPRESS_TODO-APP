// const { Tables } = require("../db.schema");

import { Tables } from "../db.schema.js";

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex){
    return knex.schema.createTable(Tables.Addresses, function(table){
        table.uuid('id',{primaryKey: true, useBinaryUuid: true})

        table.string('street')
        .notNullable()

        table.string('city')
        .notNullable()

        table.string('state')
        .notNullable()

        table.string('zip_code')
        .notNullable()

         table.string('country')
         .notNullable
    })

  
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {

    return knex.schema.dropTable(Tables.Addresses)
  
};
