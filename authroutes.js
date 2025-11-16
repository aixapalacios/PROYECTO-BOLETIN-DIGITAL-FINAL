const express = require('express');
const router = express.Router();
const { login, registroEstudiante, registroAlumnado } = require('../controllers/authcontroller');

// 🔐 LOGIN GENERAL
router.post('/login', login);

// 🎓 REGISTRO DE ESTUDIANTE
router.post('/registro-estudiante', registroEstudiante);

// 👩‍🏫 REGISTRO DE PROFESOR (ALUMNADO)
router.post('/registro-alumnado', registroAlumnado);

module.exports = router;
