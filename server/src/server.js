import express from "express"; 
import dotenv from "dotenv" ; 
import connectDB from "./config/db.js";
import cors from "cors";

dotenv.config(); 

app.use(cors());
app.use(express.json());

const app = express();

app.use("/api/cameras" , cameraRoutes);
app.use("/api/agents" , agentRoutes);
app.use("/api/events" , eventRoutes);


app.listen(8000,()=>{
    console.log("The code is running");
    connectDB();
})