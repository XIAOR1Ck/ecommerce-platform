import express from "express"
import { handleSellerRegister, handleSellerLogin } from "../controllers/seller.conroller.js"

export const SellerRouter = express.Router();

//Seller Routes
SellerRouter.post('/signup', handleSellerRegister);
SellerRouter.post('/login', handleSellerLogin)
