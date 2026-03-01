import Event from "../model/event.js";
import Camera from "../model/camera.js";

export const getRecentEvents = async (req, res) => {
  try {
    // get last 20 events, newest first
    const events = await Event.find()
      .sort({ createdAt: -1 })
      .limit(20)
      .populate("cameraId");

    res.status(200).json({
      success: true,
      data: events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const simulationDemo = async (req, res) => {
  try {
    const { cameraId, agentName, message } = req.body;

    if (!cameraId || !agentName || !message) {
      return res.status(400).json({
        success: false,
        message: "cameraId, agentName, and message are required",
      });
    }

    // Optional: check if camera exists
    const camera = await Camera.findById(cameraId);
    if (!camera) {
      return res.status(404).json({
        success: false,
        message: "Camera not found",
      });
    }

    const event = await Event.create({
      cameraId,
      agentName,
      message,
    });

    res.status(201).json({
      success: true,
      data: event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
