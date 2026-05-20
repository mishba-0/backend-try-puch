import express from 'express'; 
import 'dotenv/config';
import dbConnection from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import cors from "cors";
import blogRouter from './routes/blogRoutes.js';
  
const app = express();

dbConnection();

////// midddleware
app.use(express.json());
app.use(cors());


///// routes

app.use('/api/auth', authRoutes)
app.use('/api/blog', blogRouter)

app.get("",(req,res)=>{
res.send("<h1>Blog app Backend</h1>")
})

app.listen(process.env.PORT, ()=>console.log(`Server is running on port ${process.env.PORT}`));