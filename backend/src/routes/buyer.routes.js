import express from "express"
import { handleBuyerSignup } from "../controllers/buyer.controller.js"

export const BuyerRouter = express.Router();

//Buyer Routes
BuyerRouter.post('/signup', handleBuyerSignup)
