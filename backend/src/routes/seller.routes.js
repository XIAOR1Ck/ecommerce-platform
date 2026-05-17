import express from "express"
import { handleSellerRegister, handleSellerLogin, addProduct } from "../controllers/seller.conroller.js"
import { sellerAuthenticated } from "../middleware/auth.js";

export const SellerRouter = express.Router();

//Seller Routes
SellerRouter.post('/signup', handleSellerRegister);
SellerRouter.post('/login', handleSellerLogin);
SellerRouter.post('/addproduct', sellerAuthenticated, addProduct);
