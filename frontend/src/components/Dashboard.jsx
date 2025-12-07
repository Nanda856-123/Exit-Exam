import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    API.get("/").then((res) => setFeedbacks(res.data));
  }, []);

  const handleDelete = async (id) => {
    await API.delete(`/${id}`);
    setFeedbacks(feedbacks.filter((item) => item._id !== id));
  };

  return (
    <div className="page-container">
      <h2>Feedback Dashboard</h2>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Course Name</th>
              <th>Comments</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {feedbacks.map((fb) => (
              <tr key={fb._id}>
                <td>{fb.courseName}</td>
                <td>{fb.comments}</td>
                <td>{fb.rating}</td>
                <td>
                  <Link to={`/update/${fb._id}`}>
                    <button className="btn btn-edit">Edit</button>
                  </Link>
                  &nbsp;
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(fb._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {feedbacks.length === 0 && (
              <tr>
                <td colSpan="4">No feedbacks added yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


