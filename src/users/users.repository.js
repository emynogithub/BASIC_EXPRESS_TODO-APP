import dbConnection from "../db/db.js";
import { Identifier } from "../utils/identifier.js";
import { Tables } from "../db/db.schema.js";


export class UsersRepository{

    constructor(){
        this.dbconnection  = dbConnection;

    }

    async createUser(user){
        user.id = Identifier.generate()

        const timestamp = new Date().toISOString()
        user.created_at = timestamp;
        user.updated_at = timestamp;

        return await dbConnection
        .insert(user)
        .into(Tables.Users)
        .returning('*')
    }


    async findById(id){
        return dbConnection
        .select('*')
        .from(Tables.Users)
        .where('id', id)
        .first()

    }

    async deleteUser(id){
        const user = await this.findById(id)
        if(!user){
            return null
        }

        await dbConnection.delete().from(Tables.Users).where('id', id)
        return user;
    }
}