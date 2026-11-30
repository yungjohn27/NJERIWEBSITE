-- Mama Njeri's Kitchen - database schema
-- Import via phpMyAdmin (http://localhost/phpmyadmin > Import) or the MySQL console.

CREATE DATABASE IF NOT EXISTS mama_njeri_kitchen
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE mama_njeri_kitchen;

CREATE TABLE IF NOT EXISTS reservations (
  id               INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  full_name        VARCHAR(100) NOT NULL,
  email            VARCHAR(150) NOT NULL,
  phone            VARCHAR(20)  NOT NULL,
  reservation_date DATE         NOT NULL,
  guests           TINYINT UNSIGNED NOT NULL,
  preferred_meal   VARCHAR(50)  NOT NULL DEFAULT '',
  special_requests VARCHAR(500) NOT NULL DEFAULT '',
  status           ENUM('pending','confirmed','cancelled') NOT NULL DEFAULT 'pending',
  created_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_reservation_date (reservation_date)
) ENGINE=InnoDB;
