let songs = [
  {
    title: "Little Dolphin Fin",
    artist: "Lttmedia",
    src: "lttmedia-little-dolphin-fin-274776.mp3"
  },
  {
    title: "The Arrow of time",
    artist: "Suryanatta",
    src: "suryanatta-the-arrow-of-time-484690 (1).mp3"
  }
];

let index = 0;

let audio = document.getElementById("audio");
let title = document.getElementById("title");
let artist = document.getElementById("artist");
let progress = document.getElementById("progress");
let volume = document.getElementById("volume");
let playBtn = document.getElementById("playBtn");

function loadSong() {
  audio.src = songs[index].src;
  title.innerText = songs[index].title;
  artist.innerText = songs[index].artist;
}

loadSong();

/* Play / Pause */
function playPause() {
  if (audio.paused) {
    audio.play();
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  } else {
    audio.pause();
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  }
}

/* Next */
function nextSong() {
  index = (index + 1) % songs.length;
  loadSong();
  audio.play();
}

/* Previous */
function prevSong() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong();
  audio.play();
}

/* Progress Bar Fix */
audio.addEventListener("timeupdate", () => {
  if (!isNaN(audio.duration)) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

/* Seek */
progress.addEventListener("input", () => {
  if (!isNaN(audio.duration)) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});

/* Volume */
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

/* Autoplay */
audio.addEventListener("ended", nextSong);