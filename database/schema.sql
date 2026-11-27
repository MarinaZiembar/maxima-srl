-- Máxima srl — estructura de la base de datos (MySQL / MariaDB en cPanel)
-- Importar una sola vez desde phpMyAdmin → pestaña "Importar".

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS productos (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug            VARCHAR(120) NOT NULL,
  nombre          VARCHAR(160) NOT NULL,
  descripcion     TEXT NOT NULL,
  caracteristicas TEXT NULL,
  como_funciona   TEXT NULL,
  imagen          VARCHAR(190) NOT NULL DEFAULT '',
  galeria         JSON NULL,
  orden           SMALLINT NOT NULL DEFAULT 100,
  publicado       TINYINT(1) NOT NULL DEFAULT 1,
  creado_en       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_productos_slug (slug),
  KEY ix_productos_listado (publicado, orden)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS noticias (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug           VARCHAR(120) NOT NULL,
  titulo         VARCHAR(200) NOT NULL,
  cuerpo         TEXT NOT NULL,
  fecha          DATE NOT NULL,
  publicado      TINYINT(1) NOT NULL DEFAULT 1,
  creado_en      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_noticias_slug (slug),
  KEY ix_noticias_listado (publicado, fecha)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Mensajes del formulario (respaldo por si falla el envío de mail)
CREATE TABLE IF NOT EXISTS mensajes (
  id        INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre    VARCHAR(100) NOT NULL,
  empresa   VARCHAR(120) NULL,
  email     VARCHAR(150) NOT NULL,
  telefono  VARCHAR(40) NULL,
  mensaje   TEXT NOT NULL,
  ip_hash   CHAR(64) NOT NULL,
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY ix_mensajes_fecha (creado_en)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Límite de envíos por IP (se guarda el hash, nunca la IP)
CREATE TABLE IF NOT EXISTS limite_envios (
  ip_hash   CHAR(64) NOT NULL,
  creado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY ix_limite (ip_hash, creado_en)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
