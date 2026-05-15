import express from "express"
import cors from "cors"
import { BuyerRouter } from "./routes/buyer.routes.js";

const app = express(); //created express app

app.use(cors());
app.use(express.json());

//setup Routes
app.use('/api/buyer/', BuyerRouter);

export default app;

