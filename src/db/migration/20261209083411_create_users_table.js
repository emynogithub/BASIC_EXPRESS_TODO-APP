// import { Tables } from "../db.schema.js";
import { Tables } from "../db.schema.js";

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {

    return knex.schema.createTable(Tables.Users, function(table){

        table.uuid('id', {primaryKey: true, useBinaryUuid: true})

        table.string('first_name', 255)
        .notNullable();

        table.string('last_name', 255)
        .notNullable();

        table.date('date_of_birth')
        .notNullable();

        table.string('username', 255)
        .notNullable()
        .unique({indexName:'users_unq_username'})

        table.string('gender').notNullable()
        table.string('role').nullable().defaultTo('user')
        table.string('status').nullable().defaultTo('active')
        table.string('marital_status').nullable().defaultTo('single')


        table.string('password').notNullable();

        table.dateTime('created_at',{useTz: true, precision: 6}).defaultTo(knex.fn.now(6))
        table.dateTime('updated_at',{useTz:true, precision: 6}).defaultTo(knex.fn.now(6))
    })
  
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
    return knex.schema.dropTable(Tables.Users)
  
};
