const db = require('../db');

// 🔹 LOGIN GENERAL
const login = (req, res) => {
  const { correo, contrasena } = req.body;

  if (!correo || !contrasena) {
    return res.status(400).json({ message: "Faltan datos para iniciar sesión" });
  }

  const sql = "SELECT * FROM usuarios WHERE correo = ? AND contrasena = ?";
  db.query(sql, [correo, contrasena], (err, results) => {
    if (err) return res.status(500).json({ message: "Error en el servidor" });

    if (results.length === 0) {
      return res.status(401).json({ message: "Credenciales incorrectas" });
    }

    const u = results[0];

    // 🟢 ADMIN
    if (u.rol === 'administrador') {
      if (u.correo !== 'GVadministrador1976@gmail.com') {
        return res.status(403).json({ message: "Acceso denegado" });
      }
      return res.json({
        acceso: true,
        redirigirA: '/panel-admin.html',
        usuario: { nombre: u.nombre, rol: u.rol }
      });
    }

    // 🟡 ESTUDIANTE
    if (u.rol === 'estudiante') {
      if (u.estado !== 'aprobado') {
        return res.status(403).json({ message: "Tu cuenta está pendiente de aprobación" });
      }
      return res.json({
        acceso: true,
        redirigirA: '/panel-estudiante.html',
        usuario: { nombre: u.nombre, rol: u.rol, curso: u.curso }
      });
    }

    // 🟣 PROFESOR (ALUMNADO)
    if (u.rol === 'alumnado') {
      if (u.estado !== 'aprobado') {
        return res.status(403).json({ message: "Tu cuenta está pendiente de aprobación" });
      }
      return res.json({
        acceso: true,
        redirigirA: '/panel-alumnado.html',
        usuario: { nombre: u.nombre, rol: u.rol }
      });
    }

    return res.status(403).json({ message: "Rol desconocido o sin permisos" });
  });
};

// 🔹 REGISTRO ESTUDIANTE
const registroEstudiante = (req, res) => {
  const { nombre, correo, contrasena, dni, curso } = req.body;

  if (!nombre || !correo || !contrasena || !dni || !curso) {
    return res.status(400).json({ message: "Completa todos los campos" });
  }

  const sql = `
    INSERT INTO usuarios (nombre, dni, correo, contrasena, rol, estado, curso)
    VALUES (?, ?, ?, ?, 'estudiante', 'pendiente', ?)
  `;

  db.query(sql, [nombre, dni, correo, contrasena, curso], (err) => {
    if (err) return res.status(500).json({ message: "Error al registrar" });
    res.json({ message: "✅ Registro enviado. Espera aprobación del administrador." });
  });
};

// 🔹 REGISTRO PROFESOR (ALUMNADO)
const registroAlumnado = (req, res) => {
  const { nombre, correo, contrasena, dni } = req.body;

  if (!nombre || !correo || !contrasena || !dni) {
    return res.status(400).json({ message: "Completa todos los campos" });
  }

  const sql = `
    INSERT INTO usuarios (nombre, dni, correo, contrasena, rol, estado)
    VALUES (?, ?, ?, ?, 'alumnado', 'pendiente')
  `;

  db.query(sql, [nombre, dni, correo, contrasena], (err) => {
    if (err) return res.status(500).json({ message: "Error al registrar profesor" });
    res.json({ message: "✅ Solicitud enviada. Espera aprobación del administrador." });
  });
};

module.exports = { login, registroEstudiante, registroAlumnado };
