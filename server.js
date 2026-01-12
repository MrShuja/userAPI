import app from './app.js';
import dotenv from 'dotenv';
dotenv.config();
import connectDB from './config/db.js';
import { setDB } from './models/userModels.js'

const startServer = async ()=>{
    try{
        const PORT = process.env.PORT || 3000;
    const connection = await connectDB();
    await setDB(connection);

app.listen(PORT, ()=>{
    console.log("The server is running on ", PORT);
});
    } catch (error) {
        console.log("Error occur while startng server")
    }
};

startServer();