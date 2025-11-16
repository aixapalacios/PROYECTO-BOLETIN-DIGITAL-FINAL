const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conexión del frontend (carpeta pública)
app.use(express.static(path.join(__dirname, "../frontend")));

// Rutas
const authroutes = require("./routes/authroutes");
const notasroutes = require("./routes/notasroutes");  // ✅ Esta es la que nos importa ahora
const adminroutes = require("./routes/adminroutes");
const usuariosroutes = require("./routes/usuariosroutes");
const alumnadoroutes = require("./routes/alumnadoroutes");
const estudianteroutes = require("./routes/estudianteroutes");

// Conexión de rutas a la API
app.use("/api/auth", authroutes);
app.use("/api/notas", notasroutes); // ✅ Asegurate que esta línea esté así
app.use("/api/admin", adminroutes);
app.use("/api/usuarios", usuariosroutes);
app.use("/api/alumnado", alumnadoroutes);
app.use("/api/estudiante", estudianteroutes);

// Página principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Servidor activo
app.listen(3001, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3001");
});