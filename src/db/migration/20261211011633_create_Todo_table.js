//
import { Tables } from "../db.schema.js";

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export const up =  async function(knex) {
    return knex.schema.createTable(Tables.Todos, function(table){
        table.uuid('id', {primaryKey:true, useBinaryUuid: true})

        table.string('title')
        .notNullable()

        table.text('description')
        .notNullable()

        table.date('due_date')
        .notNullable

        table.string('priority')
        .notNullable()
        .defaultTo('pending')

        table.uuid('user_id')
        .notNullable().references('id').inTable(Tables.Users)

        table.dateTime('created_at',{useTz: true, precision: 6})
        .defaultTo(knex.fn.now(6))

        table.dateTime('updated_at',{useTz: true, precision: 6})
        .defaultTo(knex.fn.now(6))

    })
  
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export const down = function(knex) {
    return knex.schema.dropTable(Tables.Todos)
  
};
