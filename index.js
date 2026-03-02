import express from 'express';
import dotenv from 'dotenv';
import  connectDB  from './config/db.js';
import productRoutes from './routers/product.router.js';
import cors from "cors"

dotenv.config();


const app = express();    
app.use(express.json()); // Middleware to parse JSON bodies
app.use(cors()); 
 
app.use('/api', productRoutes); 
 

  
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  connectDB()    
  console.log(`Server is running on port ${PORT}`); 
});   