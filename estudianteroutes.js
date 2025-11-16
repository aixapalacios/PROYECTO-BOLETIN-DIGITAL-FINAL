// backend/routes/estudianteroutes.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// 🔹 Boletín de un alumno específico
router.get('/boletin/:nombre', (req, res) => {
  const { nombre } = req.params;

  const sql = `
    SELECT 
      u.nombre AS nombre_alumno,
      u.curso,
      m.nombre AS materia,
      n.nota1,
      n.nota2,
      n.nota_final,
      n.nota1_cuatr,
      n.nota2_cuatr,
      n.nota_final_cuatr
    FROM notas n
    LEFT JOIN usuarios u ON n.id_usuario = u.id_usuario
    LEFT JOIN materias m ON n.id_materia = m.id_materia
    WHERE u.nombre = ?
  `;

  db.query(sql, [nombre], (err, results) => {
    if (err) {
      console.error("❌ Error al obtener boletín:", err);
      return res.status(500).json({ message: "Error al obtener boletín del alumno" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "No se encontraron datos para el alumno" });
    }

    res.json(results);
  });
});

module.exports = router;

