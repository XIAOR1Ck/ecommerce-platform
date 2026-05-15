import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import Seller from "../models/seller.model.js"
import Product from "../models/product.model.js";

export const handleSellerRegister = async (req, res) => {
    try {
        const role = "seller";
        const { username, email, password, phone } = req.body;
        
        //Check the credentials
        const match =  await Seller.findOne({ email });

        if (match) {
            return res.status(409).json({error: "Email already exists!!"});
                        
    }
        // Hash the password
        const hashedPass = await bcryptjs.hash(password, 12);

        // Create New User
        const newUser = await Seller.create({
            username,
            email,
            password: hashedPass, 
            phone,
            role: role,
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


    } catch (err){
        console.error("Error During Registration!!", err);
        res.status(500).json("Failed to Register!!!");
    }
}

// Handle seller Login

export const handleSellerLogin = async (req, res) => {
    try {
       const { email, password } = req.body;
        const checkUser = await Seller.findOne({ email });
        if (!checkUser) {
            return res.status(404).json({error: "Seller Not Found"});
        }
        
        // check password
        const isMatch = await bcryptjs.compare(password, checkUser.password);

        if (!isMatch) {
            return res.status(401).json({error: "Invalid Credentials!!"});
        }

        // generate token and set cookie

        const token = jwt.sign({_id: isMatch._id}, process.env.JWT_SECRET);
        res.cookie(
            "token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
            }
        )
        .status(200)
        .json({success: true, message: "Seller login Successful"});

    } catch (err) {
       console.error("Error during login!!", err);
        res.status(500).json({error: "Failed to login!"});
    }
}
