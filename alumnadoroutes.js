const express = require('express');
const router = express.Router();
const db = require('../db');

// 📘 Cargar nota
router.post('/cargar-nota', (req, res) => {
  const { id_usuario, id_materia, curso, nota1, nota2, nota_final, nota1_cuatr, nota2_cuatr, nota_final_cuatr } = req.body;

  const sql = `
    INSERT INTO notas (
      id_usuario, 
      id_materia, 
      curso,
      nota1, 
      nota2, 
      nota_final,
      nota1_cuatr,
      nota2_cuatr,
      nota_final_cuatr
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [id_usuario, id_materia, curso, nota1, nota2, nota_final, nota1_cuatr, nota2_cuatr, nota_final_cuatr], (err) => {
    if (err) {
      console.error("❌ Error al guardar nota:", err);
      return res.status(500).json({ message: "Error al guardar nota" });
    }
    res.json({ message: "✅ Nota cargada correctamente" });
  });
});

// 📗 Ver boletines (mostrar todo con nombres reales)
// 📗 Ver boletines - usa nombre y curso directamente desde la tabla notas
router.get("/ver-boletines", (req, res) => {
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
    JOIN usuarios u ON n.id_usuario = u.id_usuario
    JOIN materias m ON n.id_materia = m.id_materia
    ORDER BY u.curso, u.nombre, m.nombre;
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error al obtener notas:", err);
      return res.status(500).json({ message: "Error al obtener notas" });
    }
    res.json(results);
  });
});

module.exports = router;