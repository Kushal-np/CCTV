import express from "express"; 
import dotenv from "dotenv" ; 
import connectDB from "./config/db.js";
import cors from "cors";
import cameraRoutes from "./routes/camera.routes.js";
import agentRoutes from "./routes/agent.routes.js";
import eventRoutes from "./routes/event.route.js";
dotenv.config(); 

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",

  })
);
app.use(express.json());

const PORT = process.env.PORT ; 

app.use("/api/cameras" , cameraRoutes);
app.use("/api/agents" , agentRoutes);
app.use("/api/events" , eventRoutes);


app.listen(PORT,()=>{
    console.log("The code is running");
    connectDB();
})