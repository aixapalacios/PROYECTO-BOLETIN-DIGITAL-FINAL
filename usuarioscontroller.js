const db = require('../db'); // conexión a la base de datos

// 🟢 Obtener todos los usuarios
const obtenerUsuarios = (req, res) => {
  db.query("SELECT * FROM usuarios", (err, results) => {
    if (err) return res.status(500).json({ message: "Error al obtener usuarios" });
    res.json(results);
  });
};

// 🟡 Crear usuario
const crearUsuario = (req, res) => {
  const { nombre, correo, contrasena, rol } = req.body;
  const sql = "INSERT INTO usuarios (nombre, correo, contrasena, rol) VALUES (?, ?, ?, ?)";
  db.query(sql, [nombre, correo, contrasena, rol], (err) => {
    if (err) return res.status(500).json({ message: "Error al crear usuario" });
    res.json({ message: "Usuario creado exitosamente" });
  });
};

// 🟠 Modificar usuario
const modificarUsuario = (req, res) => {
  const { id } = req.params;
  const { nombre, correo, rol } = req.body;
  const sql = "UPDATE usuarios SET nombre=?, correo=?, rol=? WHERE id_usuario=?";
  db.query(sql, [nombre, correo, rol, id], (err) => {
    if (err) return res.status(500).json({ message: "Error al modificar usuario" });
    res.json({ message: "Usuario modificado exitosamente" });
  });
};

// 🔴 Eliminar usuario
const eliminarUsuario = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM usuarios WHERE id_usuario = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ message: "Error al eliminar usuario" });
    res.json({ message: "Usuario eliminado correctamente" });
  });
};
module.exports = {
  obtenerUsuarios,
  crearUsuario,
  modificarUsuario,
  eliminarUsuario
};

