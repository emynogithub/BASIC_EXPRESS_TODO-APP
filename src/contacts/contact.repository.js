import dbConnection from "../db/db.js"
import { Tables } from "../db/db.schema.js"

export class ContactRepository{
    constructor(){
        this.dbConnection = dbConnection

    }

    async findByEmail(email){
        return await this.dbConnection
        .select('*')
        .from(Tables.Contacts)
        .where('email', email)
    }

    async findByPhone(phone){
        return await this.dbConnection
        .select('*')
        .from(Tables.Contacts)
        .where('phone_number', phone)
    }

    async createNewContact(contact){
        return this.dbConnection
        .insert(contact)
        .into(Tables.Contacts)
        .returning('*')
    }
}