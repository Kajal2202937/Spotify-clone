// --------------------
// Global Variables
// --------------------
let currFolder = "";
let currentSong = null;
let songs = [];
let currentSongIndex = -1;

// --------------------
// Time Format (MM:SS)
// --------------------
function formatSecondsToMMSS(seconds) {
  if (isNaN(seconds)) return "00:00";

  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

// --------------------
// Update Song Timer + Seekbar
// --------------------
function updateSongTime() {
  if (!currentSong || !currentSong.duration) return;

  const currentTime = currentSong.currentTime;
  const duration = currentSong.duration;

  document.querySelector(".song-time-period").innerHTML =
    `${formatSecondsToMMSS(currentTime)} / ${formatSecondsToMMSS(duration)}`;

  document.querySelector(".circle").style.left =
    `${(currentTime / duration) * 100}%`;
}

// --------------------
// Update Volume Icon
// --------------------
function updateVolumeIcon() {
  const volumeIcon = document.querySelector(".volume");

  if (!volumeIcon || !currentSong) return;

  volumeIcon.src = currentSong.muted
    ? "../assets/images/volumeoff.svg"
    : "../assets/images/volumehigh.svg";
}

// --------------------
// Fetch Songs from Server
// --------------------
async function getsongs(folder) {
  try {
    currFolder = folder.replace(/^\/+|\/+$/g, "");

    const response = await fetch(
      `../api/getsong.php?folder=${encodeURIComponent(currFolder)}`,
    );

    const data = await response.json();

    if (data.error) throw new Error(data.error);

    songs = data;
    renderPlaylist();
    currentSongIndex = 0;

    return songs;
  } catch (err) {
    console.error("Failed to fetch songs", err);
    return [];
  }
}

// --------------------
// Render Playlist UI
// --------------------
function renderPlaylist() {
  const songUl = document.querySelector(".songlist ul");
  songUl.innerHTML = "";

  songs.forEach((song, i) => {
    const cleanName = decodeURIComponent(
      song.split("/").pop().replaceAll("_", " ").replace(".mp3", ""),
    );

    songUl.innerHTML += `
      <li data-index="${i}">
        <img class="invert" src="../assets/images/music.svg" />
        <div class="info">${cleanName}</div>
        <div class="playnow">
          <span>Play</span>
          <img class="invert" src="../assets/images/play.svg" />
        </div>
      </li>
    `;
  });

  // Click on song
  document.querySelectorAll(".songlist li").forEach((li) => {
    li.addEventListener("click", () => {
      const index = parseInt(li.dataset.index);
      currentSongIndex = index;
      playMusic(songs[index], false, index);
      updateVolumeIcon();
    });
  });
}

// --------------------
// Play Music
// --------------------
function playMusic(track, pause = false, index = null) {
  if (!track) return;

  if (currentSong) {
    currentSong.pause();
  }

  if (index !== null) {
    currentSongIndex = index;
  }

  currentSong = new Audio(`../${currFolder}/${track}`);

  document.querySelector(".songinfo").innerHTML = decodeURIComponent(
    track.split("/").pop().replaceAll("_", " "),
  );

  currentSong.addEventListener("timeupdate", updateSongTime);

  currentSong.addEventListener("ended", () => {
    if (currentSongIndex + 1 < songs.length) {
      currentSongIndex++;
      playMusic(songs[currentSongIndex]);
    } else {
      document.getElementById("play").src = "../assets/images/play.svg";
    }
  });

  document.querySelector(".song-time-period").innerHTML = "00:00 / 00:00";

  if (!pause) {
    currentSong.play();
    document.getElementById("play").src = "../assets/images/pause.svg";
  }
}

// --------------------
// Player Controls
// --------------------
function setupPlayerControls() {
  const playButton = document.getElementById("play");
  const prevButton = document.getElementById("previous");
  const nextButton = document.getElementById("next");
  const volumeButton = document.querySelector(".volume");
  const seekbar = document.querySelector(".seekbar");

  // Play / Pause
  playButton.addEventListener("click", () => {
    if (!currentSong) return;

    if (currentSong.paused) {
      currentSong.play();
      playButton.src = "../assets/images/pause.svg";
    } else {
      currentSong.pause();
      playButton.src = "../assets/images/play.svg";
    }

    updateVolumeIcon();
  });

  // Previous
  prevButton.addEventListener("click", () => {
    if (currentSongIndex > 0) {
      currentSongIndex--;
      playMusic(songs[currentSongIndex]);
    }
  });

  // Next
  nextButton.addEventListener("click", () => {
    if (currentSongIndex + 1 < songs.length) {
      currentSongIndex++;
      playMusic(songs[currentSongIndex]);
    }
  });

  // Mute / Unmute
  volumeButton.addEventListener("click", () => {
    if (!currentSong) return;

    currentSong.muted = !currentSong.muted;
    updateVolumeIcon();
  });

  // Seekbar
  seekbar.addEventListener("click", (e) => {
    if (!currentSong || !currentSong.duration) return;

    const percent = e.offsetX / seekbar.getBoundingClientRect().width;

    currentSong.currentTime = percent * currentSong.duration;
  });
}

// --------------------
// Hamburger Menu
// --------------------
function setupHamburgerControls() {
  const hamburger = document.querySelector(".hamburger");
  const closeBtn = document.querySelector(".close");
  const sidebar = document.querySelector(".left");

  hamburger.addEventListener("click", () => {
    sidebar.style.left = "0";
  });

  closeBtn.addEventListener("click", () => {
    sidebar.style.left = "-100%";
  });
}

// --------------------
// Album Cards Click
// --------------------
function setupCardClicks() {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", async () => {
      const folder = card.dataset.folder;

      if (folder) {
        const loadedSongs = await getsongs(`songs/${folder}`);

        if (loadedSongs.length) {
          playMusic(loadedSongs[0], true);
        }

        updateVolumeIcon();
      }
    });
  });
}

// --------------------
// Main Entry
// --------------------
async function main() {
  setupPlayerControls();
  setupHamburgerControls();
  setupCardClicks();

  const loadedSongs = await getsongs("songs");

  if (loadedSongs.length) {
    playMusic(loadedSongs[0], true);
  }
}

main();
