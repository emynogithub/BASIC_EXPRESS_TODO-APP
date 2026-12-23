import express from 'express';
import dotenv from 'dotenv'
import dbConnection from './db/db.js';
import AuthController from "./Auth/Auth.controller.js"

dotenv.config()

const app = express();

app.use(express.json());

app.use("/auth", AuthController)

app.get("/ping",(req, res)=>{

    return res.status(200).json({message:"pong"})

})

app.post("/echo", (req, res)=>{

    return res.status(200).json({message: req.body});

})

app.get("/db-check", async (req, res)=>{
    try{
    const result = await dbConnection.raw("select current_database()")

    const tables = await dbConnection.raw(
        "select table_name from information_schema.tables where table_schema = ? order by table_name",
        ["public"]
    )

    return res.status(200).json({
        table1: tables,
        status:"connected",
        database: result.rows[0].current_database,
        table: tables.rows.map((row)=> row.table_name)
    })
}catch(error){
    return res.status(500).json({
        status: "failed",
        error: error.message
    })
}

})

const port = 5000;

app.listen(port, "0.0.0.0", ()=>
 console.log(`server running at http://localhost:${port}`))


