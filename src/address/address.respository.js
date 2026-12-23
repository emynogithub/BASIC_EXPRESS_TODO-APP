import dbConnection from "../db/db.js";
import { Tables } from "../db/db.schema.js";
import { Identifier } from "../utils/identifier.js";


export class AddressRepository {
    constructor(){
        this.dbConnection = dbConnection
    }

    async createNewAddress(address){
        address.id = Identifier.generate()


        return await this.dbConnection
        .insert(address)
        .into(Tables.Addresses)
        .returning('*')

        
    }

    async deleteAddress(id){
        return await this.dbConnection
        .delete()
        .from(Tables.Addresses)
        .where('id', id)
        .returning('*')
    }
}