const db = require("../db");
const express = require("express");
const router = express.Router();

const {
  obtenerUsuarios,
  crearUsuario,
  modificarUsuario,
  eliminarUsuario
} = require("../controllers/usuarioscontroller");

router.get("/", obtenerUsuarios);
router.post("/", crearUsuario);
router.put("/:id", modificarUsuario);
router.delete("/:id", eliminarUsuario);

router.get('/listar', (req, res) => {
  const sql = 'SELECT id_usuario, nombre, correo, rol FROM usuarios';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Error al obtener usuarios' });
    res.json(results);
  });
});
module.exports = router;
