// Variables to track the current folder, current playing song, and list of songs
let currFolder;
let currentSong;
let songs = [];

// --- Utility Functions ---

// Formats seconds into MM:SS format for time display
function formatSecondsToMMSS(seconds) {
    if (isNaN(seconds)) return "00:00"; // If invalid input, return default
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// Updates the song timer UI and progress bar (circle position)
function updateSongTime() {
    const currentTime = currentSong.currentTime;
    const duration = currentSong.duration;
    document.querySelector(".song-time-period").innerHTML = `${formatSecondsToMMSS(currentTime)} / ${formatSecondsToMMSS(duration)}`;
    document.querySelector(".circle").style.left = `${(currentTime / duration) * 100}%`;
}

// Changes the volume icon based on mute status
function updateVolumeIcon() {
    const volumeIcon = document.querySelector(".volume");
    volumeIcon.src = currentSong.muted ? "volumeoff.svg" : "volumehigh.svg";
}

// --- Fetch and Render Songs ---

// Fetches songs from the server for a given folder
async function getsongs(folder) {
    try {
        currFolder = folder;
        const response = await fetch(`getsong.php?folder=${encodeURIComponent(folder)}`);
        const data = await response.json();

        if (data.error) throw new Error(data.error); // If server sends error

        songs = data;      // Store songs globally
        renderPlaylist();  // Create the playlist UI
        currentSongIndex = 0;  // Reset song index to start
        return songs;
    } catch (err) {
        console.error("Failed to fetch songs", err);
        return [];
    }
}

// Builds the song list on the left sidebar dynamically
function renderPlaylist() {
    const songUl = document.querySelector(".songlist ul");
    songUl.innerHTML = ""; // Clear previous list

    songs.forEach((song, i) => {
        const cleanName = decodeURIComponent(song.split("/").pop().replaceAll("_", " ").replaceAll(".mp3", " "));
        songUl.innerHTML += `
            <li data-index="${i}">
                <img class="invert" src="music.svg" alt="">
                <div class="info">
                    <div>${cleanName}</div>
                </div>
                <div class="playnow">
                    <span>Play now</span>
                    <img class="invert" src="play.svg" alt="">
                </div>
            </li>`;
    });

    // Add click event to each song in the playlist
    document.querySelectorAll(".songlist li").forEach(li => {
        li.addEventListener("click", (e) => {
            const index = parseInt(li.dataset.index);
            currentSongIndex=index;
            playMusic(songs[index], false, index); // include index 
            updateVolumeIcon();    
        });
    });
}

// --- Music Player Control Functions ---

// Current index of the song being played
let currentSongIndex = -1;

// Play a song by given track name (file path)
function playMusic(track, pause = false, index = null) {
    if (currentSong) {
        currentSong.pause(); // Stop previous song
    }

    if (index !== null) {
        currentSongIndex = index; // Set currentSongIndex if passed
    }

    currentSong = new Audio(`${currFolder}/${track}`);

    document.querySelector(".songinfo").innerHTML = decodeURIComponent(track.split("/").pop().replaceAll("_", " "));

    currentSong.addEventListener("timeupdate", updateSongTime);

    currentSong.addEventListener("ended", () => {
        if (currentSongIndex + 1 < songs.length) {
            currentSongIndex++;
            playMusic(songs[currentSongIndex], false, currentSongIndex);
            updateVolumeIcon();
        } else {
            document.getElementById("play").src = "play.svg";
        }
    });
    

    document.querySelector(".song-time-period").innerHTML = "00:00 / 00:00";

    if (!pause) {
        currentSong.play();
        document.getElementById("play").src = "pause.svg";
    }
}

// Setup all player control buttons (play/pause/next/previous/volume/seekbar)
function setupPlayerControls() {
    const playButton = document.getElementById("play");
    const prevButton = document.getElementById("previous");
    const nextButton = document.getElementById("next");
    const volumeButton = document.querySelector(".volume");
    const seekbar = document.querySelector(".seekbar");

    // Play/Pause Button click
    playButton.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play();
            playButton.src = "pause.svg";
            updateVolumeIcon();
        } else {
            currentSong.pause();
            playButton.src = "play.svg";
            document.querySelector(".volume").src="volumeoff.svg";
        }
    });

    // Previous song button click
    prevButton.addEventListener("click", () => {
        if (currentSongIndex > 0) {
            currentSongIndex--;
            playMusic(songs[currentSongIndex]);
        }
        updateVolumeIcon();
    });

    // Next song button click
    nextButton.addEventListener("click", () => {
        if (currentSongIndex + 1 < songs.length) {
            currentSongIndex++;
            playMusic(songs[currentSongIndex]);
        }
        updateVolumeIcon();
    });

    // Volume icon click (mute/unmute)
    volumeButton.addEventListener("click", () => {
        currentSong.muted = !currentSong.muted;
        updateVolumeIcon();
    });

    // Seekbar click to seek song
    seekbar.addEventListener("click", (e) => {
        const percent = (e.offsetX / seekbar.getBoundingClientRect().width);
        currentSong.currentTime = percent * currentSong.duration;
    });
}

// --- Hamburger Menu for Responsive Layout ---

// Setup hamburger menu open/close functionality for mobile view
function setupHamburgerControls() {
    const hamburger = document.querySelector(".hamburger");
    const closeBtn = document.querySelector(".close");
    const leftSidebar = document.querySelector(".left");

    hamburger.addEventListener("click", () => {
        leftSidebar.style.left = "0"; // Slide sidebar into view
        leftSidebar.style.backgroundColor = "rgba(145, 140, 140, 0.84)";
        leftSidebar.style.padding = "2px";
        closeBtn.style.opacity = "1"; // Show close button
    });

    closeBtn.addEventListener("click", () => {
        leftSidebar.style.left = "-100%"; // Hide sidebar
        closeBtn.style.opacity = "0"; // Hide close button
    });
}

// --- Cards Click for Different Albums/Folders ---

// When user clicks on a card (album/folder), load its songs
function setupCardClicks() {
    document.querySelectorAll(".card").forEach(card => {
        card.addEventListener("click", async (e) => {
            const folder = card.dataset.folder;
            if (folder) {
                const loadedSongs = await getsongs(`songs/${folder}`);
                // if (loadedSongs.length) playMusic(loadedSongs[0]); // Play first song
                updateVolumeIcon();
            }
        });
    });
}

// --- Main Function (Entry point) ---

async function main() {
    setupPlayerControls();       // Setup music controls
    setupHamburgerControls();    // Setup hamburger menu for mobile
    setupCardClicks();           // Setup card clicks for albums/folders
    const loadedSongs = await getsongs("songs"); // Load default songs
    if (loadedSongs.length) playMusic(loadedSongs[0], true); // Load but don't play immediately
}
main(); // Call main
