import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    cameraId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Camera",
      required: true,
    },

    agentName: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true } // corrected from "timestamp:true"
);

const Event = mongoose.model("Event", EventSchema);
export default Event;
