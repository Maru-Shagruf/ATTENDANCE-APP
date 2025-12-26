const Attendance = require('../models/Attendance');
const updateExcelSheet = require('../utils/excelUtils');


exports.markAttendance = async (req, res) => {
  try {
    let {
      course,
      subject,
      semester,
      division,
      date,
      present,
      enrollStart,
      enrollEnd,
    } = req.body;


    course = course.toUpperCase();
    subject = subject.toUpperCase();
    semester = semester.toUpperCase();
    division = division.toUpperCase();


    const existing = await Attendance.findOne({
      course,
      subject,
      semester,
      division,
      date
    });

    if (existing) {
      return res.status(409).json({ error: 'Attendance already marked for this class and date.' });
    }

    
    await Attendance.create({
      course, subject, semester, division, date, present
    });

  
    updateExcelSheet({
      course,
      subject,
      semester,
      division,
      date,
      presentRolls: present,
      enrollStart,
      enrollEnd
    });

    res.status(200).json({ message: 'Attendance marked successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};


exports.getStudentAttendance = async (req, res) => {
  try {
    let { rollno, course, subject, semester, division } = req.query;

    course = course.toUpperCase();
    subject = subject.toUpperCase();
    semester = semester.toUpperCase();
    division = division.toUpperCase();
    rollno = rollno.trim();

    const records = await Attendance.find({
      course,
      subject,
      semester,
      division
    });

    const totalClasses = records.length;
    const presentCount = records.filter(r => r.present.includes(rollno)).length;

    const percentage = totalClasses > 0
      ? ((presentCount / totalClasses) * 100).toFixed(2)
      : 'N/A';

    res.status(200).json({
      rollno,
      course,
      subject,
      semester,
      division,
      totalClasses,
      presentCount,
      attendancePercentage: percentage
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

const path = require('path');
const fs = require('fs');

exports.downloadAttendanceFile = async (req, res) => {
  try {
    let fileName;

    if (req.query.file) {
      fileName = req.query.file;
    } else {
      let { course, subject, semester, division } = req.query;

      if (!course || !subject || !semester || !division) {
        return res.status(400).json({ error: 'Missing query parameters (course, subject, semester, division) or file name.' });
      }

      course = course.toUpperCase();
      subject = subject.toUpperCase();
      semester = semester.toUpperCase();
      division = division.toUpperCase();

      fileName = `${course}_${subject}_${semester}_${division}.xlsx`;
    }

    const filePath = path.join(__dirname, '..', 'excel', fileName);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'Attendance file not found' });
    }

    res.download(filePath, fileName);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error downloading attendance file' });
  }
};


exports.listAllFiles = async (req, res) => {
  try {
    const folderPath = path.join(__dirname, '..', 'excel');

    if (!fs.existsSync(folderPath)) {
      return res.status(404).json({ error: 'Excel folder not found' });
    }

    const files = fs.readdirSync(folderPath);
    const excelFiles = files.filter(file => file.endsWith('.xlsx'));

    res.status(200).json(excelFiles);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch file list' });
  }
};
