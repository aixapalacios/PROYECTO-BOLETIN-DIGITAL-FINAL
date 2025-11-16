const express = require('express');
const router = express.Router();
const db = require('../db');

// Crear usuario
// Crear usuario
router.post('/crear-usuarios', (req, res) => {
  const { nombre, correo, contrasena, rol } = req.body;

  // ❌ No permitir crear más administradores
  if (rol === 'administrador') {
    return res.status(403).json({ message: "No está permitido crear más administradores" });
  }

  const sql = 'INSERT INTO usuarios (nombre, correo, contrasena, rol) VALUES (?, ?, ?, ?)';
  db.query(sql, [nombre, correo, contrasena, rol], (err) => {
    if (err) return res.status(500).json({ message: 'Error al crear usuario' });
    res.json({ message: 'Usuario creado correctamente' });
  });
});

// Modificar usuario
router.put('/modificar-usuarios', (req, res) => {
  const { id_usuario, nombre, correo, contrasena, rol } = req.body;
  const campos = [];
  const valores = [];

  if (nombre) { campos.push('nombre = ?'); valores.push(nombre); }
  if (correo) { campos.push('correo = ?'); valores.push(correo); }
  if (contrasena) { campos.push('contrasena = ?'); valores.push(contrasena); }
  if (rol) { campos.push('rol = ?'); valores.push(rol); }

  if (campos.length === 0)
    return res.status(400).json({ message: 'No se enviaron cambios' });

  const sql = `UPDATE usuarios SET ${campos.join(', ')} WHERE id_usuario = ?`;
  valores.push(id_usuario);

  db.query(sql, valores, (err) => {
    if (err) return res.status(500).json({ message: 'Error al modificar usuario' });
    res.json({ message: 'Usuario modificado correctamente' });
  });
});

// Eliminar usuario
router.delete('/eliminar-usuarios/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM usuarios WHERE id_usuario = ?';
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ message: 'Error al eliminar usuario' });
    res.json({ message: 'Usuario eliminado correctamente' });
  });
});
// 📋 Obtener todos los usuarios pendientes (estudiantes y profes)
router.get("/pendientes", (req, res) => {
  const sql = `
    SELECT id_usuario, nombre, correo, curso, rol
    FROM usuarios
    WHERE estado = 'pendiente' AND (rol = 'estudiante' OR rol = 'alumnado')
  `;
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error al obtener pendientes" });
    }
    res.json(results);
  });
});

// ✅ Aprobar usuario (cambia estado a 'aprobado')
router.put("/aprobar/:id", (req, res) => {
  const { id } = req.params;
  const sql = "UPDATE usuarios SET estado = 'aprobado' WHERE id_usuario = ?";
  
  db.query(sql, [id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error al aprobar usuario" });
    }
    res.json({ message: "Usuario aprobado correctamente ✅" });
  });
});

module.exports = router;
