import express from "express";
import dotenv from "dotenv-safe";
import cors from 'cors';
import dependencies from "./infrastructure/dependencies";

const app = express();
app.use(express.urlencoded({extended: false}));
app.use(cors())
app.use(express.json());

dotenv.config();


const port = 3000;

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
})