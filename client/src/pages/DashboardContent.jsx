import { useState } from 'react';
import axios from 'axios';
import { toUpperCaseForm } from '../utils/toUpperCaseForm';

const semesters = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
const divisions = ['A', 'B', 'C'];
const courses = ['BBA', 'BCA', 'MCA', 'MBA', 'MSC', 'BSC', 'DIPLOMA'];


export default function Dashboard({ faculty }) {
  const [form, setForm] = useState({
    course: '',
    subject: '',
    semester: '',
    division: '',
    enrollStart: '',
    enrollEnd: '',
    presentRolls: '',
  });

  const [processed, setProcessed] = useState([]);
  const [message, setMessage] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleProcess = async () => {
    const upperForm = toUpperCaseForm(form);
    const rollArray = upperForm.presentRolls
      .split(/[\s,]+/)
      .map(r => r.trim())
      .filter((v, i, arr) => v && arr.indexOf(v) === i)
      .sort((a, b) => Number(a) - Number(b));

    // ⚠️ Range check
    const start = parseInt(upperForm.enrollStart);
    const end = parseInt(upperForm.enrollEnd);
    const outOfRange = rollArray.filter(r => Number(r) < start || Number(r) > end);
    if (outOfRange.length > 0) {
      setMessage(`⚠️ Roll numbers out of range: ${outOfRange.join(', ')}`);
      return;
    }

    setProcessed(rollArray);

    const date = new Date().toLocaleDateString('en-GB');

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/attendance/mark`, {
        ...upperForm,
        present: rollArray,
        date,
        enrollStart: upperForm.enrollStart,
        enrollEnd: upperForm.enrollEnd,
      });

      setMessage('✅ Attendance marked successfully!');
    } catch (err) {
      if (err.response && err.response.status === 409) {
        setMessage('⚠️ Attendance already marked for this class and date.');
      } else {
        console.error(err);
        setMessage('❌ Failed to mark attendance. Please try again.');
      }
    }
  };

  const handleSortAndCount = () => {
    const rollArray = form.presentRolls
      .split(/[\s,]+/) // split by space or comma
      .map(r => r.trim())
      .filter((v, i, arr) => v && arr.indexOf(v) === i)
      .sort((a, b) => Number(a) - Number(b)); // sort ascending

    setProcessed(rollArray);
    setMessage(`ℹ️ Total Students Entered: ${rollArray.length}`);
  };


  return (
    <div className="container py-4">
      <h3 className="mb-3 text-primary">Welcome, {faculty.id}</h3>

      <div className="row g-2">
        <div className="col-md-6">
          <select className="form-select" name="course" value={form.course} onChange={handleChange}>
            <option value="">Select Course</option>
            {courses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

        </div>
        <div className="col-md-6">
          <input className="form-control" type="text" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} />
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
        <div className="col-md-2">
          <input className="form-control" type="number" name="enrollStart" placeholder="Start" value={form.enrollStart} onChange={handleChange} />
        </div>
        <div className="col-md-2">
          <input className="form-control" type="number" name="enrollEnd" placeholder="End" value={form.enrollEnd} onChange={handleChange} />
        </div>
      </div>

      <div className="mt-3">
        <textarea className="form-control" rows="5" name="presentRolls" placeholder="Enter present roll numbers separated by commas" value={form.presentRolls} onChange={handleChange} />
      </div>

      <div className="mt-3 d-grid gap-2 d-md-flex">
        <button className="btn btn-info" onClick={handleSortAndCount}>
          Sort & Count
        </button>
        <button className="btn btn-success" onClick={handleProcess}>
          Submit Attendance
        </button>
      </div>


      {message && (
        <div className={`mt-3 alert ${message.startsWith('✅') ? 'alert-success' : 'alert-danger'}`}>
          {message}
        </div>
      )}
      {validationError && (
        <div className="mt-3 alert alert-warning">
          {validationError}
        </div>
      )}

      {processed.length > 0 && (
        <div className="mt-4">
          <h5>✅ Present Students ({processed.length})</h5>
          <p>{processed.join(', ')}</p>
        </div>
      )}
    </div>
  );
}
