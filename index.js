import express from "express";
import connectDb from "./db.js";
import expenseRoute from "./routes/expenseRoutes.js";
import cors from "cors";
//import expenseSchema from "./models/expenseSchema.js";
const app=express();
app.use(express.json());
app.use(cors())
connectDb();
app.use('/api/expense',expenseRoute);
//to insert expense detail 


const PORT =7000;

app.listen(PORT,()=>{
    console.log("server is running port"+PORT);
   
    
});