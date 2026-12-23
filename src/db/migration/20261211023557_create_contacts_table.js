// const { Tables } = require("../db.schema");
import { Tables } from "../db.schema.js";

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex){
    return knex.schema.createTable(Tables.Contacts, function(table){
        table.uuid('id', {primaryKey: true, useBinaryUuid: true})

        table.string('phone_number', 11)
        .notNullable()
        .unique();

        table.string('email')
        .notNullable()
        .unique()

        table.uuid('user_id')
        .notNullable()
        .references('id')
        .inTable(Tables.Users)

        table.uuid('address_id')
        .notNullable().references('id')
        .inTable(Tables.Addresses)
    })
  
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
    return knex.schema.dropTable(Tables.Contacts)
  
};
