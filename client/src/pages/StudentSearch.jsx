import { useState } from 'react';
import axios from 'axios';

const semesters = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
const divisions = ['A', 'B', 'C'];

export default function StudentSearch() {
  const [form, setForm] = useState({
    rollno: '',
    course: '',
    subject: '',
    semester: '',
    division: ''
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearch = async () => {
    try {
      setError('');
      setResult(null);
      const query = new URLSearchParams({
        ...form,
      }).toString();

      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/attendance/student?${query}`);


      setResult(res.data);
    } catch (err) { 
      console.error(err);
      setError('No data found or server error.');
    }
  };

  return (
    <div className="container py-5">
      <h3 className="text-primary mb-4">🔍 Student Attendance Lookup</h3>

      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="Roll No" name="rollno" value={form.rollno} onChange={handleChange} />
        </div>
        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="Course" name="course" value={form.course} onChange={handleChange} />
        </div>
        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="Subject" name="subject" value={form.subject} onChange={handleChange} />
        </div>
        <div className="col-md-4">
          <select className="form-select" name="semester" value={form.semester} onChange={handleChange}>
            <option value="">Semester</option>
            {semesters.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="col-md-4">
          <select className="form-select" name="division" value={form.division} onChange={handleChange}>
            <option value="">Division</option>
            {divisions.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div className="col-md-4 d-grid">
          <button className="btn btn-info" onClick={handleSearch}>Check Attendance</button>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {result && (
        <div className="alert alert-success mt-3">
          <h5>🎓 Roll No: {result.rollno}</h5>
          <p><strong>Total Classes:</strong> {result.totalClasses}</p>
          <p><strong>Present:</strong> {result.presentCount}</p>
          <p><strong>Attendance %:</strong> {result.attendancePercentage}%</p>
        </div>
      )}
    </div>
  );
}
