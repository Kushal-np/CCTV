import Camera from "../model/camera.js";


export const getAllCameras = async (req, res) => {
  try {
    const cameras = await Camera.find().populate("assignedAgent");

    res.status(200).json({
      success: true,
      data: cameras,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const addCameras = async (req, res) => {
  try {
    const {
      name,
      location,
      streamUrl,
      status,
      assignedAgent,
    } = req.body;

    if (!name || !location) {
      return res.status(400).json({
        success: false,
        message: "name and location are required",
      });
    }

    const camera = await Camera.create({
      name,
      location,
      streamUrl,
      status,
      assignedAgent,
    });

    res.status(201).json({
      success: true,
      data: camera,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


export const toggleCameras = async (req, res) => {
  try {
    const camera = await Camera.findById(req.params.id);

    if (!camera) {
      return res.status(404).json({
        success: false,
        message: "Camera not found",
      });
    }

    camera.status = camera.status === "online" ? "offline" : "online";
    await camera.save();

    res.status(200).json({
      success: true,
      data: camera,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const assignAgent = async (req, res) => {
  try {
    const { agentId } = req.body;

    if (!agentId) {
      return res.status(400).json({
        success: false,
        message: "agentId is required",
      });
    }

    const camera = await Camera.findByIdAndUpdate(
      req.params.id,
      { assignedAgent: agentId },
      { new: true }
    ).populate("assignedAgent");

    if (!camera) {
      return res.status(404).json({
        success: false,
        message: "Camera not found",
      });
    }

    res.status(200).json({
      success: true,
      data: camera,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }  
};
