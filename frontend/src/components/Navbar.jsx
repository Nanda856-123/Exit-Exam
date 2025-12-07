import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2>Feedback Admin Panel</h2>
      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/add">Add Feedback</Link>
      </div>
    </nav>
  );
}

