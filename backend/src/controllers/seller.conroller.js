import jwt from "jsonwebtoken";
import multer from "multer";
import bcryptjs from "bcryptjs";
import Seller from "../models/seller.model.js"
import Product from "../models/product.model.js";
import path from "path";

// Initialize multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), "src", "uploads")); // Store uploaded files in the 'uploads' folder
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`); // Set the filename to current timestamp + original name
  },
});
const upload = multer({ storage })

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
        const token = jwt.sign({_id: newUser._id}, process.env.JWT_SECRET, {expiresIn: '7d'});

        //set cookie using the JWT
        res.cookie(
            "token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax"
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

        const token = jwt.sign({_id: checkUser._id}, process.env.JWT_SECRET, {expiresIn: '7d'});
        res.cookie(
            "token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax"
            }
        )
        .status(200)
        .json({success: true, message: "Seller login Successful"});
    } catch (err) {
       console.error("Error during login!!", err);
        res.status(500).json({error: "Failed to login!"});
    }
}

// Upload product for selling
export const addProduct = async (req, res) => {
    //use multer's upload middleware to handle image uploads
    upload.single('image')(req,res, async (err) => {
    
    if (err) {
        res.status(400).json({error: err.message});
}
//
    try {
       const { name, description, price, category } = req.body; 
        // ensure image is uploaded
        if (!req.file) {
            return res.status(400).json({error: "Image is required!!!"});
        }
         // create a new product after the image upload is verified
        const newProduct = new Product({
            name,
            description,
            price,
            category,
            image: `/uploads/${req.file.filename}`, 
            seller: req.user._id, // user is attached to the request by the middleware
});
            
            // Save to mongodb
            await newProduct.save();

            res.status(200).json({
                message: "Product added Successfully!!",
                product: newProduct,
});

    } catch (error) {
       console.error("Error adding product", error);
        res.status(500).json({
message: "Internam Server error",
error: err.message});
    }
//
});
    
}
