import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";     
import StudentSearch from "./pages/StudentSearch";
import DownloadAttendance from "./pages/DownloadAttendance";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/student" element={<StudentSearch />} />
        <Route path="/download" element={<DownloadAttendance />} />
      </Routes>
    </Router>
  );
}

export default App;
