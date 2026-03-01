import express from "express";
import {
  getAllCameras,
  addCameras,
  toggleCameras,
  assignAgent,
} from "../controllers/camera.controller.js";

const router = express.Router();

router.get("/", getAllCameras);
router.post("/add-cameras", addCameras);
router.patch("/:id/status", toggleCameras);
router.patch("/:id/assign-agent", assignAgent);

export default router;
