import express from "express"
import cors from "cors"

const app = express(); //created express app

app.use(cors());
app.use(express.json());

export default app;

