// Song data
const songs = [
    {
        title: "Summer Vibes",
        artist: "DJ Sunshine",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        cover: "https://picsum.photos/seed/song1/300/300",
        duration: "6:12"
    },
    {
        title: "Midnight Dreams",
        artist: "Luna Eclipse",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        cover: "https://picsum.photos/seed/song2/300/300",
        duration: "7:05"
    },
    {
        title: "Electric Pulse",
        artist: "The Synthwave",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        cover: "https://picsum.photos/seed/song3/300/300",
        duration: "5:48"
    },
    {
        title: "Ocean Waves",
        artist: "Nature Sounds",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        cover: "https://picsum.photos/seed/song4/300/300",
        duration: "6:33"
    },
    {
        title: "Urban Beat",
        artist: "City Lights",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        cover: "https://picsum.photos/seed/song5/300/300",
        duration: "5:21"
    }
];

// DOM Elements
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const shuffleBtn = document.getElementById('shuffle');
const repeatBtn = document.getElementById('repeat');
const progressBar = document.getElementById('progress-bar');
const progress = document.getElementById('progress');
const volumeBar = document.getElementById('volume-bar');
const volumeLevel = document.getElementById('volume-level');
const volumeText = document.getElementById('volume-text');
const songTitle = document.getElementById('song-title');
const artistName = document.getElementById('artist-name');
const albumArt = document.getElementById('album-art');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const playlistEl = document.getElementById('playlist');
const autoplayToggle = document.getElementById('autoplay');
const likeBtn = document.getElementById('like');
const downloadBtn = document.getElementById('download');

// State variables
let songIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let autoplay = true;

// Initialize
function init() {
    loadSong(songs[songIndex]);
    renderPlaylist();
    updateVolume(0.7); // Default volume 70%
}

// Load song details
function loadSong(song) {
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    albumArt.src = song.cover;
    audio.src = song.src;
    durationEl.textContent = song.duration;
    
    // Update playlist active state
    document.querySelectorAll('.playlist-item').forEach((item, index) => {
        if (index === songIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Play song
function playSong() {
    isPlaying = true;
    audio.play();
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    albumArt.parentElement.classList.add('playing');
}

// Pause song
function pauseSong() {
    isPlaying = false;
    audio.pause();
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    albumArt.parentElement.classList.remove('playing');
}

// Toggle play/pause
function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

// Previous song
function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }
    loadSong(songs[songIndex]);
    if (isPlaying) {
        playSong();
    }
}

// Next song
function nextSong() {
    if (isShuffle) {
        songIndex = Math.floor(Math.random() * songs.length);
    } else {
        songIndex++;
        if (songIndex > songs.length - 1) {
            songIndex = 0;
        }
    }
    loadSong(songs[songIndex]);
    if (isPlaying) {
        playSong();
    }
}

// Update progress bar
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    
    // Update current time
    const currentMinutes = Math.floor(currentTime / 60);
    const currentSeconds = Math.floor(currentTime % 60);
    currentTimeEl.textContent = `${currentMinutes}:${currentSeconds < 10 ? '0' + currentSeconds : currentSeconds}`;
}

// Set progress on click
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
}

// Update volume
function updateVolume(value) {
    audio.volume = value;
    volumeLevel.style.width = `${value * 100}%`;
    volumeText.textContent = `${Math.round(value * 100)}%`;
}

// Set volume on click
function setVolume(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const volume = clickX / width;
    updateVolume(volume);
}

// Toggle shuffle
function toggleShuffle() {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
}

// Toggle repeat
function toggleRepeat() {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle('active', isRepeat);
    audio.loop = isRepeat;
}

// Toggle autoplay
function toggleAutoplay() {
    autoplay = autoplayToggle.checked;
}

// Render playlist
function renderPlaylist() {
    playlistEl.innerHTML = '';
    songs.forEach((song, index) => {
        const item = document.createElement('div');
        item.classList.add('playlist-item');
        if (index === songIndex) item.classList.add('active');
        
        item.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">
            <div class="playlist-info">
                <div class="playlist-title">${song.title}</div>
                <div class="playlist-artist">${song.artist}</div>
            </div>
            <div class="playlist-duration">${song.duration}</div>
        `;
        
        item.addEventListener('click', () => {
            songIndex = index;
            loadSong(songs[songIndex]);
            playSong();
        });
        
        playlistEl.appendChild(item);
    });
}

// Auto play next song
function autoPlayNext() {
    if (autoplay && !isRepeat) {
        nextSong();
        playSong();
    }
}

// Event Listeners
playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
shuffleBtn.addEventListener('click', toggleShuffle);
repeatBtn.addEventListener('click', toggleRepeat);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', autoPlayNext);
progressBar.addEventListener('click', setProgress);
volumeBar.addEventListener('click', setVolume);
autoplayToggle.addEventListener('change', toggleAutoplay);

// Initialize the player
init();