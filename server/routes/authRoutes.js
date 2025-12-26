const express = require('express');
const router = express.Router();
const { loginFaculty } = require('../controllers/authController');

router.post('/login', loginFaculty);

module.exports = router;
