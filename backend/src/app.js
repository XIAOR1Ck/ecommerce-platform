import express from "express"
import cors from "cors"
import { BuyerRouter } from "./routes/buyer.routes.js";
import { SellerRouter } from "./routes/seller.routes.js";

const app = express(); //created express app

app.use(cors());
app.use(express.json());

//setup Routes
app.use('/api/buyer/', BuyerRouter);
app.use('/api/seller/', SellerRouter);

export default app;

