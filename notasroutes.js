// backend/routes/notasroutes.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// 📘 Obtener todas las notas (para el boletín general)
router.get("/", (req, res) => {
  const sql = `
    SELECT 
      u.nombre AS nombre_alumno,
      u.curso AS curso,
      m.nombre AS materia,
      n.nota1, n.nota2, n.nota_final,
      n.nota1_cuatr, n.nota2_cuatr, n.nota_final_cuatr
    FROM notas n
    JOIN usuarios u ON n.id_usuario = u.id_usuario
    JOIN materias m ON n.id_materia = m.id_materia
  `;
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error al obtener notas:", err);
      return res.status(500).json({ message: "Error al obtener notas" });
    }
    res.json(results);
  });
});


// 📘 Obtener boletín de un alumno específico
router.get("/alumno/:nombre", (req, res) => {
  const nombre = req.params.nombre;
  const sql = `
    SELECT 
      u.curso AS curso,
      m.nombre AS materia, 
      n.nota1, n.nota2, n.nota_final,
      n.nota1_cuatr, n.nota2_cuatr, n.nota_final_cuatr
    FROM notas n
    JOIN usuarios u ON n.id_usuario = u.id_usuario
    JOIN materias m ON n.id_materia = m.id_materia
    WHERE u.nombre = ?
  `;
  db.query(sql, [nombre], (err, results) => {
    if (err) {
      console.error("Error al obtener boletín:", err);
      return res.status(500).json({ message: "Error al obtener boletín" });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "No se encontraron notas para este alumno" });
    }
    res.json(results);
  });
});


// 📗 Cargar nueva nota
router.post("/cargar-notas", (req, res) => {
  const {
    nombre_alumno,
    curso,
    materia,
    nota1,
    nota2,
    nota_final,
    nota1_cuatr,
    nota2_cuatr,
    nota_final_cuatr
  } = req.body;

  if (!nombre_alumno || !materia || !curso) {
    return res.status(400).json({ message: "Faltan datos obligatorios" });
  }

  // Buscar el usuario
  const findUserSql = "SELECT id_usuario FROM usuarios WHERE nombre = ?";
  db.query(findUserSql, [nombre_alumno], (err, users) => {
    if (err) {
      console.error("Error buscando usuario:", err);
      return res.status(500).json({ message: "Error al procesar usuario" });
    }

    // Función auxiliar para crear la nota
    const createNoteWithUser = (id_usuario) => {
      const findMatSql = "SELECT id_materia FROM materias WHERE nombre = ?";
      db.query(findMatSql, [materia], (err, mats) => {
        if (err) {
          console.error("Error buscando materia:", err);
          return res.status(500).json({ message: "Error al procesar materia" });
        }

        const insertNota = (id_materia) => {
          const insertSql = `
            INSERT INTO notas 
            (id_usuario, id_materia, nota1, nota2, nota_final, nota1_cuatr, nota2_cuatr, nota_final_cuatr)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          `;
          db.query(
            insertSql,
            [
              id_usuario,
              id_materia,
              nota1 || null,
              nota2 || null,
              nota_final || null,
              nota1_cuatr || null,
              nota2_cuatr || null,
              nota_final_cuatr || null
            ],
            (err) => {
              if (err) {
                console.error("Error al insertar nota:", err);
                return res.status(500).json({ message: "Error al cargar nota" });
              }
              return res.json({ message: "✅ Nota cargada correctamente" });
            }
          );
        };

        // Si existe la materia, usamos su ID, si no, la creamos
        if (mats.length > 0) insertNota(mats[0].id_materia);
        else {
          const insertMatSql = "INSERT INTO materias (nombre) VALUES (?)";
          db.query(insertMatSql, [materia], (err, r) => {
            if (err) {
              console.error("Error creando materia:", err);
              return res.status(500).json({ message: "Error al crear materia" });
            }
            insertNota(r.insertId);
          });
        }
      });
    };

    // Si el usuario ya existe, usamos su ID
    if (users.length > 0) {
      createNoteWithUser(users[0].id_usuario);
    } else {
      // Si no existe, lo creamos con el curso incluido
      const insertUserSql = `
        INSERT INTO usuarios (nombre, correo, contrasena, rol, curso)
        VALUES (?, NULL, NULL, 'estudiante', ?)
      `;
      db.query(insertUserSql, [nombre_alumno, curso], (err, r) => {
        if (err) {
          console.error("Error creando usuario:", err);
          return res.status(500).json({ message: "Error al crear usuario" });
        }
        createNoteWithUser(r.insertId);
      });
    }
  });
});

module.exports = router;
