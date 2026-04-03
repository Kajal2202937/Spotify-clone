<?php
if (isset($_GET['folder'])) {
    $folder = $_GET['folder'];

    // SECURITY: Sanitize the folder name
    $folder = str_replace('..', '', $folder); // No directory traversal!

    // Build the real full local path
    $dir = __DIR__ . '/' . $folder; // Example: C:/xampp/htdocs/project1/songs/ArijitSingh

    if (is_dir($dir)) {
        $songs = array_diff(scandir($dir), array('..', '.'));

        $audio_files = [];
        foreach ($songs as $song) {
            if (preg_match('/\.(mp3|wav|ogg)$/i', $song)) {
                $audio_files[] = $song;
            }
        }

        echo json_encode($audio_files);
    } else {
        echo json_encode(["error" => "Folder not found"]);
    }
} else {
    echo json_encode(["error" => "No folder specified"]);
}
?>
