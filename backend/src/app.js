import express from "express"
import cors from "cors"
import { BuyerRouter } from "./routes/buyer.routes.js";
import { SellerRouter } from "./routes/seller.routes.js";
import cookieParser from "cookie-parser";
import { fetchAllProducts ,productdetails } from "./controllers/product.controller.js";

const app = express(); //created express app

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(express.json({limit: '50mb'}));
app.use(cookieParser());
app.use("/uploads", express.static("src/uploads"));

//setup Routes
app.use('/api/buyer/', BuyerRouter);
app.use('/api/seller/', SellerRouter);
app.get('/api/getproducts', fetchAllProducts);
app.get('/api/getproducts/:id', productdetails);

export default app;

