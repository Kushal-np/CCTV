import Agent from "../model/agent.js";


export const getAllAgents = async (req, res) => {
  try {
    const agents = await Agent.find();

    res.status(200).json({
      success: true,
      data: agents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const seedAllAgents = async (req, res) => {
  try {
    const agents = [
      {
        name: "Motion Detector",
        type: "motion",
        description: "Detects movement in frame",
      },
      {
        name: "Face Recognition",
        type: "face",
        description: "Identifies faces",
      },
      {
        name: "Intrusion Alert",
        type: "intrusion",
        description: "Detects unauthorized entry",
      },
    ];

    await Agent.deleteMany({});
    const createdAgents = await Agent.insertMany(agents);

    res.status(201).json({
      success: true,
      data: createdAgents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
