// Importacion de modulos
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Configuracion de la aplicacion
const app = express();
app.use(cors());
app.use(express.json());

// Ruta por defecto
app.get("/", (req, res) => {
  res.send("¡Servidor funcionando correctamente!");
});

// Importar rutas
const userRoutes = require("./routes/user.routes");

//Usar rutas
app.use("/api/users", userRoutes);

// Conexion a la base de datos y arranque del servidor
mongoose
  .connect(
    "mongodb+srv://jesusruiz_db_user:U5m8DBQJS9iNkkAY@cluster0.iployo8.mongodb.net/?appName=Cluster0"
  )
  .then(() => {
    console.log("Conexion a la base de datos exitosa");
    app.listen(3000, () => {
      console.log("Servidor escuchando en el puerto 3000");
    });
  })
  .catch((error) => {
    console.error("Error al conectar a la base de datos:", error);
  });
