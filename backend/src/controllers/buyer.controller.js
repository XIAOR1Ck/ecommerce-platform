import jwt from "jsonwebtoken"
import bcryptjs from "bcryptjs"
import Buyer from "../models/buyer.model.js"
import Order from "../models/orders.model.js"
import Product from"../models/product.model.js"

export const handleBuyerSignup = async (req, res) => {
    try {
        const role = "buyer";
        //get user details from the request body
        const { username, email, password, phone, deliveryLocation } = req.body; 

        //check if the email is already used.
        const match = await Buyer.findOne({email});
        if (match) {
            return res.status(409).json({error: "Email already exists!"});
        }

        //Hash the password
        const hashedPass = await bcryptjs.hash(password, 12);

        // Create New User
        const newUser = await Buyer.create({
            username,
            email,
            password: hashedPass, 
            phone,
            role,
            deliveryLocation: deliveryLocation
        });

        //Generate jwt token
        const token = jwt.sign({_id: newUser._id}, process.env.JWT_SECRET);

        //set cookie using the JWT
        res.cookie(
            "token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
            }
        )
        .status(200)
        .json({success: true, message: "User creation Successful"});

    
    } catch (err) {
        console.error("Error During Registration");
        res.status(500).json({error: "Registration Failed!!"});
        
    }
}

