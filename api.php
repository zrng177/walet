<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$host = "localhost";
$user = "root";
$pass = "";
$db = "wallet_db";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die(json_encode(["error" => "Database connection failed"]));
}

$action = $_GET["action"] ?? "";

if ($action === "list") {
    $result = $conn->query("SELECT user, item, amount, description, date FROM transactions ORDER BY date DESC");
    $data = [];
    while ($row = $result->fetch_assoc()) $data[] = $row;
    echo json_encode($data);
}
elseif ($action === "add") {
    $user = $_GET["user"] ?? "";
    $item = $_GET["item"] ?? "";
    $amount = $_GET["amount"] ?? 0;
    $desc = $_GET["desc"] ?? "";

    if ($user && $item && $amount) {
        $stmt = $conn->prepare("INSERT INTO transactions (user, item, amount, description) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("ssds", $user, $item, $amount, $desc);
        $stmt->execute();
        echo json_encode(["success" => true]);
    } else echo json_encode(["error" => "Missing fields"]);
}
elseif ($action === "clear") {
    $conn->query("DELETE FROM transactions");
    echo json_encode(["success" => true]);
}
else echo json_encode(["error" => "Invalid action"]);

$conn->close();
?>
