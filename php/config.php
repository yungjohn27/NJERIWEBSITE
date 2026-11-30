<?php
// Database settings - XAMPP defaults (user "root", empty password).
// Change these if your MySQL setup is different.
const DB_HOST = 'localhost';
const DB_USER = 'root';
const DB_PASS = '';
const DB_NAME = 'mama_njeri_kitchen';

date_default_timezone_set('Africa/Nairobi');

/**
 * Open a MySQL connection. Returns null if it fails.
 */
function db_connect(): ?mysqli
{
    mysqli_report(MYSQLI_REPORT_OFF);
    $conn = @new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    if ($conn->connect_errno) {
        error_log('MySQL connection failed: ' . $conn->connect_error);
        return null;
    }
    $conn->set_charset('utf8mb4');
    return $conn;
}
