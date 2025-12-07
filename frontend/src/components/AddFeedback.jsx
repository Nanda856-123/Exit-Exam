import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AddFeedback() {
  const [courseName, setCourseName] = useState("");
  const [comments, setComments] = useState("");
  const [rating, setRating] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/", { courseName, comments, rating });
    navigate("/");
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h2>Add Feedback</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Course Name"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
          />

          <textarea
            placeholder="Feedback Comments"
            value={comments}
            onChange={(e) => setComments(e.target.value)}
          ></textarea>

          <input
            type="number"
            placeholder="Rating (1-5)"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />

          <button type="submit" className="btn btn-primary">
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
}

