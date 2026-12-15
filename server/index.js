import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './utils/db.js';
import {userRouter} from './routes/user.route.js';
import { companyRouter } from './routes/company.route.js';
import { jobRouter } from './routes/job.route.js';
import { applicationRouter } from './routes/application.route.js';
import multer from 'multer'
dotenv.config({});
let app=express();


const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>{
    connectDB();
    console.log(`Server is running on port ${PORT}`);
});

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use(cors({
    origin: true,
    credentials: true
}));
const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL, // e.g., https://vercel.app (no trailing slash)
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);



app.use('/user',userRouter);
app.use('/company',companyRouter);
app.use('/job',jobRouter);
app.use('/application',applicationRouter);
app.get("/yoman",(req,res)=>{
    res.send("Yo man You Got the screen");
})