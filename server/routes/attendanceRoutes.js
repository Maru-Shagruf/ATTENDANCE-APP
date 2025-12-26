const express = require('express');
const router = express.Router();

const {
  markAttendance,
  getStudentAttendance,
  downloadAttendanceFile,
  listAllFiles 
} = require('../controllers/attendanceController');

router.post('/mark', markAttendance);
router.get('/student', getStudentAttendance);
router.get('/download', downloadAttendanceFile);

router.get('/files', listAllFiles);

module.exports = router;
