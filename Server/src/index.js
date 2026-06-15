import express from "express";
import cors from 'cors';
import mongoose from 'mongoose';
import dns from "dns";

import { userRouter } from "./routes/users.js"

dns.setServers(["1.1.1.1","8.8.8.8"]);


const app = express(); 

app.use(express.json());
app.use(cors());

app.use("/auth", userRouter)

mongoose.connect("mongodb+srv://ekenimohangelo_db_user:hCV!2hs82_WjZqZ@mediaestatev1.strgqp7.mongodb.net/?appName=mediaestatev1")

app.listen(3001, () => {
    console.log("SERVER STARTED!")
})