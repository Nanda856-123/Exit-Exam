import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  comments: { type: String, required: true },
  rating: { type: Number, required: true }
});

export default mongoose.model("Feedback", feedbackSchema);
