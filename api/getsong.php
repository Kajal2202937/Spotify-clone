<?php
header('Content-Type: application/json');

if (!isset($_GET['folder'])) {
    echo json_encode(["error" => "No folder specified"]);
    exit;
}

$folder = str_replace('..', '', $_GET['folder']);
$dir = realpath(__DIR__ . '/../' . $folder);

if (!$dir || !is_dir($dir)) {
    echo json_encode(["error" => "Folder not found"]);
    exit;
}

$files = array_diff(scandir($dir), ['.', '..']);

$result = [];

foreach ($files as $file) {
    if (preg_match('/\.(mp3|wav|ogg)$/i', $file)) {
        $result[] = $file;
    }
}

echo json_encode($result);
exit;
?>