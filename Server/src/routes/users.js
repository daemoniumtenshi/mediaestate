import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { UserModel } from "../models/Users.js";

const router = express.Router()

router.post("/signup", async(req, res) => {
    const { firstName, lastName, email, phoneNumber, password, confirmPassword } = req.body;

    const user = await UserModel.findOne({ firstName });
    const phone = await UserModel.findOne({ phoneNumber });

    if(phone) {
        return res.json({ message: "Phone number already in use"})
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const hashedConfirmPassword = await bcrypt.hash(confirmPassword, 10);

    const newUser = new UserModel({firstName, lastName, email, phoneNumber, password: hashedPassword, confirmPassword: hashedConfirmPassword})
    await newUser.save();

    res.json({message: "User registered successfully"});
    
});











export {router as userRouter};