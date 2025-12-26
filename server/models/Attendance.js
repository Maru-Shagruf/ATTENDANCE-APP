const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  course: String,
  subject: String,
  semester: String,
  division: String,
  date: String,
  present: [String], 
});

module.exports = mongoose.model('Attendance', attendanceSchema);
