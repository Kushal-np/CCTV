import express from "express";
import {
  getRecentEvents,
  simulationDemo,
} from "../controllers/event.controller.js";

const router = express.Router();

router.get("/", getRecentEvents);
router.post("/simulate", simulationDemo);

export default router;
