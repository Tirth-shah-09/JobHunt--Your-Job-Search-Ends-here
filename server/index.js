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

// Required on Render so Express trusts HTTPS headers from the proxy
app.set("trust proxy", 1);

const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL?.replace(/\/$/, ""),
].filter(Boolean);

const vercelPreviewPattern =
  /^https:\/\/job-hunt-your-job-search-ends-here(?:-[a-z0-9-]+)?\.vercel\.app$/;

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        vercelPreviewPattern.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const isProduction =
  process.env.NODE_ENV === "production" || Boolean(process.env.RENDER);

// Use these same options in res.cookie(...) and res.clearCookie(...)
const cookieOptions = {
  httpOnly: true,
  secure: isProduction, // true on Render (HTTPS), false on local HTTP
  sameSite: isProduction ? "none" : "lax", // "none" allows cross-site cookies
  maxAge: 24 * 60 * 60 * 1000, // 1 day
};


app.use('/user',userRouter);
app.use('/company',companyRouter);
app.use('/job',jobRouter);
app.use('/application',applicationRouter);
app.get("/yoman",(req,res)=>{
    res.send("Yo man You Got the screen");
})