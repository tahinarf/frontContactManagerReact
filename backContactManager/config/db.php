<?php
// ---------------------------------------------
// Connexion MySQL via MySQLi
// ---------------------------------------------

$host = "localhost";
$user = "root";
$pass = "";
$db   = "contacts_db";

// Connexion MySQLi
$conn = new mysqli($host, $user, $pass, $db);

// Vérifie la connexion
if ($conn->connect_error) {
    die("Erreur connexion DB: " . $conn->connect_error);
}
?>

