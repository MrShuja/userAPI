import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config();

const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

if(!DB_HOST || !DB_USER || !DB_PASSWORD || !DB_NAME) {
    throw new Error("Missing Database env variable");
};

const connectDB = async ()=>{
    try {
        // create connection without DB
        const connection = await mysql.createConnection({
            host:DB_HOST,
            user:DB_USER,
            password:DB_PASSWORD
        }) 
        console.log("Connection created")
        // Create Db if not exists

        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
        console.log("DB is created");

        await connection.end();

        // creating connection with DB
        const db = await mysql.createConnection({
            host:DB_HOST,
            user:DB_USER,
            password:DB_PASSWORD,
            database:DB_NAME
        });
        console.log("Connection with DB is created");

        //create Table if not exists
        await db.query(`CREATE TABLE IF NOT EXISTS user4 (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(50) NOT NULL,
            email VARCHAR(30) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL 
            )`);

            console.log("Database and table is ready");
            return db;
    } catch (error) {
        console.error("Error occcur while creating connection",error.message);
        process.exit(1);
    }
};

export default connectDB;