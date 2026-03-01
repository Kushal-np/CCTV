import mongoose from "mongoose";

const CameraSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    streamUrl: {
      type: String,
      default:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },

    status: {
      type: String,
      enum: ["online", "offline"],
      default: "online",
    },

    assignedAgent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Agent",
      default: null,
    },
  },
  { timestamps: true }
);

const Camera = mongoose.model("Camera", CameraSchema);
export default Camera;
