-- Script SQL para crear la base de datos y tabla manualmente (opcional)
-- La aplicación crea esto automáticamente, pero puedes usar este script si prefieres

CREATE DATABASE IF NOT EXISTS event_registrations CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE event_registrations;

CREATE TABLE IF NOT EXISTS registrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  correo VARCHAR(255) NOT NULL,
  mensaje TEXT NOT NULL,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_correo (correo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

