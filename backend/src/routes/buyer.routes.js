import express from "express"
import { handleBuyerSignup, handleBuyerLogin } from "../controllers/buyer.controller.js"

export const BuyerRouter = express.Router();

//Buyer Routes
BuyerRouter.post('/signup', handleBuyerSignup);
BuyerRouter.post('/login', handleBuyerLogin);
