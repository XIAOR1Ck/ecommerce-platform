import jwt from "jsonwebtoken"
import Buyer from "../models/buyer.model.js"
import Seller from "../models/seller.model.js"

export const sellerAuthenticated = async (req, res, next) => {
    const { token } = req.cookies;
    // check if token is present
    if (!token) {
    return res.status(401).json({error: "Invalid Token"}); 
    }
    try {
       // Check validity
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // check id
        if (!decoded._id) {
            return res.status(401).json({error: "Invalid Token"}); 
        }

        // Find the user in seller
        const seller = await Seller.findById(decoded._id);

        if (!seller) {
            return res.status(404).json({error: "Seller not found!!"});
        }

        // attach the user to the request object
        req.user = seller;
        
        // call the next middleware
        next()


    
    } catch (err) {
        console.error("Error verifying token", err);
        return res.status(401).json({error: "Authentication failed!"});
        
    }

}

export const buyerAuthenticated = async (req, res, next) => {
    const { token } = req.cookies;
    // check if token is present
    if (!token) {
    return res.status(401).json({error: "Invalid Token"}); 
    }
    try {
       // Check validity
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // check id
        if (!decoded._id) {
            return res.status(401).json({error: "Invalid Token"}); 
        }

        // Find the user in seller
        const buyer = await Buyer.findById(decoded._id);

        if (!buyer) {
            return res.status(404).json({error: "Buyer not found!!"});
        }

        // attach the user to the request object
        req.user = buyer;
        
        // call the next middleware
        next()


    
    } catch (err) {
        console.error("Error verifying token", err);
        return res.status(401).json({error: "Authentication failed!"});
        
    }

}
