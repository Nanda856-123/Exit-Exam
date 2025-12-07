import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import AddFeedback from "./components/AddFeedback";
import UpdateFeedback from "./components/UpdateFeedback";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add" element={<AddFeedback />} />
        <Route path="/update/:id" element={<UpdateFeedback />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
