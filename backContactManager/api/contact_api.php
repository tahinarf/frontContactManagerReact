<?php
//include "config/db.php";


include __DIR__ . "/../config/db.php";
/* ================================
       CORS (React → PHP)
   ================================ */
header("Access-Control-Allow-Origin: *");

//header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");





ini_set("display_errors", 1);
ini_set("display_startup_errors", 1);
error_reporting(E_ALL);



// Répondre aux requêtes OPTIONS (preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}





if (!isset($conn)) {
    die("ERREUR : connexion DB non initialisée.");
}


$method = $_SERVER["REQUEST_METHOD"];

/* ============================================
   1) GET — Retourner tous les contacts
   ============================================ */
if ($method === "GET") {

    $res = $conn->query("SELECT * FROM contacts ORDER BY id DESC");
    $data = [];

    while ($row = $res->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode($data);
    exit;
}


/* ============================================
   2) POST — Ajouter un contact
   ============================================ */
if ($method === "POST") {

    $name  = trim($_POST["name"]);
    $email = trim($_POST["email"]);
    $phone = trim($_POST["phone"]);

    // Validation
    if (!$name || !$email || !$phone) {
        echo json_encode(["error" => "Tous les champs sont obligatoires"]);
        exit;
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(["error" => "Email invalide"]);
        exit;
    }
    if (!preg_match("/^[0-9 +]+$/", $phone)) {
        echo json_encode(["error" => "Téléphone invalide"]);
        exit;
    }

    // Upload avatar
   /* $uploadDir = __DIR__ . "/../uploads/"; // remonte d’un dossier depuis api/
    if (!empty($_FILES["avatar"]["name"])) {
        $allowed = ["jpg", "jpeg", "png", "gif"];
        $ext = strtolower(pathinfo($_FILES["avatar"]["name"], PATHINFO_EXTENSION));

        if (!in_array($ext, $allowed)) {
            echo json_encode(["error" => "Format image non valide"]);
            exit;
        }

        $avatarName = time() . "_" . $_FILES["avatar"]["name"];
        move_uploaded_file($_FILES["avatar"]["tmp_name"], $uploadDir . $avatarName);
    }


    // Insertion SQL
    $stmt = $conn->prepare("INSERT INTO contacts (name,email,phone,avatar) VALUES (?,?,?,?)");
    $stmt->bind_param("ssss", $name, $email, $phone, $avatarName);
    $stmt->execute();

    echo json_encode(["success" => true]);
    exit;*/


   $avatarName = null; // Toujours initialiser
    $uploadDir = __DIR__ . "/../uploads/";

    if (!empty($_FILES["avatar"]["name"])) {
        $allowed = ["jpg", "jpeg", "png", "gif"];
        $ext = strtolower(pathinfo($_FILES["avatar"]["name"], PATHINFO_EXTENSION));

        if (!in_array($ext, $allowed)) {
            echo json_encode(["error" => "Format image non valide"]);
            exit;
        }

        // Nettoyer le nom du fichier pour éviter les caractères problématiques
        $safeName = preg_replace("/[^a-zA-Z0-9_.]/", "_", $_FILES["avatar"]["name"]);
        $avatarName = time() . "_" . $safeName;

        if (!move_uploaded_file($_FILES["avatar"]["tmp_name"], $uploadDir . $avatarName)) {
            echo json_encode(["error" => "Impossible de sauvegarder l'image"]);
            exit;
        }
    }
     // Insertion SQL
    $stmt = $conn->prepare("INSERT INTO contacts (name,email,phone,avatar) VALUES (?,?,?,?)");
    $stmt->bind_param("ssss", $name, $email, $phone, $avatarName);
    $stmt->execute();

    echo json_encode(["success" => true]);
    exit;

}


/* ============================================
   3) PUT — Modifier un contact
   ============================================ */
if ($method === "PUT") {

    $data = json_decode(file_get_contents("php://input"), true);

    $id    = intval($data["id"]);
    $name  = trim($data["name"]);
    $email = trim($data["email"]);
    $phone = trim($data["phone"]);

    // Validation
    if (!$name || !$email || !$phone) {
        echo json_encode(["error" => "Champs requis"]);
        exit;
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(["error" => "Email invalide"]);
        exit;
    }
    if (!preg_match("/^[0-9 +]+$/", $phone)) {
        echo json_encode(["error" => "Téléphone invalide"]);
        exit;
    }

    // Update
    $stmt = $conn->prepare("UPDATE contacts SET name=?,email=?,phone=? WHERE id=?");
    $stmt->bind_param("sssi", $name, $email, $phone, $id);
    $stmt->execute();

    echo json_encode(["success" => true]);
    exit;
}


/* ============================================
   4) DELETE — Supprimer un contact
   ============================================ */
if ($method === "DELETE") {
    $id = intval($_GET["id"]);
    $conn->query("DELETE FROM contacts WHERE id=$id");
    echo json_encode(["success" => true]);
    exit;
}

?>
