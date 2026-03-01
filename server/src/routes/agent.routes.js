import express from "express";
import {
  getAllAgents,
  seedAllAgents,
} from "../controllers/agent.controller.js";

const router = express.Router();

router.get("/", getAllAgents);
router.post("/seed", seedAllAgents);

export default router;
