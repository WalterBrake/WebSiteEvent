const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
const { body, validationResult } = require("express-validator");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configuración de la base de datos
const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "event_registrations",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

// Crear pool de conexiones
const pool = mysql.createPool(dbConfig);


// Validaciones para el formulario
const validateRegistration = [
  body("nombre")
    .trim()
    .notEmpty()
    .withMessage("El nombre es requerido")
    .isLength({ min: 2 })
    .withMessage("El nombre debe tener al menos 2 caracteres")
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/)
    .withMessage("El nombre solo puede contener letras y espacios"),

  body("correo")
    .trim()
    .notEmpty()
    .withMessage("El correo es requerido")
    .isEmail()
    .withMessage("El correo debe ser válido")
    .normalizeEmail(),

  body("mensaje")
    .trim()
    .notEmpty()
    .withMessage("El mensaje es requerido")
    .isLength({ min: 10 })
    .withMessage("El mensaje debe tener al menos 10 caracteres")
    .isLength({ max: 1000 })
    .withMessage("El mensaje no puede exceder 1000 caracteres"),
];

// Endpoint de registro
app.post("/api/register", validateRegistration, async (req, res) => {
  try {
    // Verificar errores de validación
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { nombre, correo, mensaje } = req.body;

    // Verificar si el correo ya está registrado
    const [existing] = await pool.query(
      "SELECT id FROM registrations WHERE correo = ?",
      [correo]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Este correo electrónico ya está registrado",
      });
    }

    // Insertar registro en la base de datos
    const [result] = await pool.query(
      "INSERT INTO registrations (nombre, correo, mensaje) VALUES (?, ?, ?)",
      [nombre, correo, mensaje]
    );

    res.status(201).json({
      success: true,
      message: "Registro exitoso",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error al procesar el registro:", error);
    res.status(500).json({
      success: false,
      message: "Error interno del servidor",
    });
  }
});


// Inicializar servidor
async function startServer() {

  app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
  });
}

startServer();
