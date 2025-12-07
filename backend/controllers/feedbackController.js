import Feedback from "../models/Feedback.js";

// get all feedbacks
export const getFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find();
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: "Error fetching feedbacks" });
  }
};

// add feedback
export const addFeedback = async (req, res) => {
  try {
    const { courseName, comments, rating } = req.body;

    const newFeedback = new Feedback({ courseName, comments, rating });
    await newFeedback.save();

    res.json({ message: "Feedback Added", feedback: newFeedback });
  } catch (err) {
    res.status(500).json({ message: "Error adding feedback" });
  }
};

// update feedback
export const updateFeedback = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Feedback.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Error updating feedback" });
  }
};

// delete feedback
export const deleteFeedback = async (req, res) => {
  try {
    const { id } = req.params;

    await Feedback.findByIdAndDelete(id);

    res.json({ message: "Feedback Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting feedback" });
  }
};
