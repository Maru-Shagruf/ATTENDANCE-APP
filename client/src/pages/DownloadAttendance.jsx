import { useState, useEffect } from 'react';
import { Container, Button, ListGroup, Spinner } from 'react-bootstrap';
import axios from 'axios';

const DownloadAttendance = () => {
  const [faculty, setFaculty] = useState(() => {
    const saved = localStorage.getItem('faculty');
    return saved ? JSON.parse(saved) : null;
  });

  const [loginForm, setLoginForm] = useState({ id: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`, loginForm);
      localStorage.setItem('faculty', JSON.stringify(res.data.faculty));
      setFaculty(res.data.faculty);
    } catch (err) {
      setLoginError('Invalid ID or password.');
    }
  };

  const fetchFiles = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/attendance/files`);
      setFiles(res.data);
    } catch (err) {
      console.error(err);
      setFetchError('Failed to load files. Server error.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (fileName) => {
    window.open(`${import.meta.env.VITE_API_URL}/api/attendance/download?file=${fileName}`, '_blank');
  };

  useEffect(() => {
    if (faculty) {
      fetchFiles();
    }
  }, [faculty]);

  if (!faculty) {
    return (
      <Container className="mt-5">
        <h3 className="mb-3 text-primary">Faculty Login</h3>
        {loginError && <div className="alert alert-danger">{loginError}</div>}
        <input
          type="text"
          name="id"
          placeholder="Faculty ID"
          className="form-control mb-2"
          onChange={handleLoginChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="form-control mb-2"
          onChange={handleLoginChange}
        />
        <button className="btn btn-primary w-100" onClick={handleLogin}>
          Login
        </button>
      </Container>
    );
  }

  return (
  <Container className="mt-4 p-4 border rounded shadow-sm bg-light">
    <div className="d-flex justify-content-between align-items-center mb-3">
      <h4 className="mb-0">📂 Available Attendance Files</h4>
      <Button variant="outline-danger" size="sm" onClick={() => {
        localStorage.removeItem('faculty');
        setFaculty(null);
      }}>
        Logout
      </Button>
    </div>


      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : fetchError ? (
        <p className="text-danger">{fetchError}</p>
      ) : files.length === 0 ? (
        <p>No attendance files found.</p>
      ) : (
        <ListGroup>
          {files.map((file, idx) => (
            <ListGroup.Item key={idx} className="d-flex justify-content-between align-items-center">
              {file}
              <Button variant="outline-success" onClick={() => handleDownload(file)}>
                Download
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </Container>
  );
};

export default DownloadAttendance;
