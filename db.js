import mongoose from "mongoose";
// const MONGO_URI="mongodb://localhost:27017/expenseCrud";
const MONGO_URI="mongodb+srv://hemanthkr1505_db_user:12345@cluster0.3lttruc.mongodb.net/expenseCrud";
const connectDb=async()=>{
    
    try {
       await mongoose.connect(MONGO_URI); 
       console.log("Mongodb connected!")
    } catch (error) {
     console.log(error);   
    }
};
export default connectDb;
