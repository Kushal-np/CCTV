import mongoose from "mongoose"; 

const connectDB = async() =>{
    try{
        const connect = await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongoose is running");
    }
    catch(error){
        console.log("Database stopped running");
        console.log(error);
    }
}

export default connectDB ; 