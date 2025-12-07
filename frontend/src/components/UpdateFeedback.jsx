import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

export default function UpdateFeedback() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [courseName, setCourseName] = useState("");
  const [comments, setComments] = useState("");
  const [rating, setRating] = useState("");

  useEffect(() => {
    API.get(`/${id}`).then((res) => {
      const { courseName, comments, rating } = res.data;
      setCourseName(courseName);
      setComments(comments);
      setRating(rating);
    });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await API.put(`/${id}`, { courseName, comments, rating });
    navigate("/");
  };

  return (
    <div className="page-container">
      <div className="form-card">
        <h2>Update Feedback</h2>

        <form onSubmit={handleUpdate}>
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
            Update Feedback
          </button>
        </form>
      </div>
    </div>
  );
}

