import express from 'express';
import dotenv from 'dotenv';
import userRouter from './routes/userRoutes.js';
import messageRouter from './routes/messageRoutes.js';
import connectToDB from './config/database.js';
import cookieParser from 'cookie-parser';
dotenv.config();
const app = express();
const port = process.env.PORT 

app.get('/', (req,res) =>{
  res.send("Your Server is Created");
})
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use('/api/v1/users',userRouter);
app.use('/api/v1/message', messageRouter);

app.listen(port, () =>{
 connectToDB();
  console.log(`Server is Running on ${port}`);
})

