// ===== DOM要素の取得 =====
const songSelectScreen = document.getElementById("song-select-screen");
const playerScreen = document.getElementById("player-screen");
const songList = document.getElementById("song-list");
const audio = document.getElementById("audio");
const lyricsEl = document.getElementById("lyrics");
const slider = document.getElementById("slider");
const currentTimeEl = document.getElementById("currentTime");
const remainingTimeEl = document.getElementById("remainingTime");
const jacketEl = document.getElementById("jacket");
const songTitleEl = document.getElementById("song-title");
const artistNameEl = document.getElementById("artist-name");
const bgEl = document.getElementById("bg");

// ===== 再生状態管理 =====
let currentPlaylist = [];
let currentSongIndex = 0;
let isShuffled = false;
let repeatMode = 0; // 0: オフ, 1: 全曲リピート, 2: 1曲リピート

let userScrolling = false;
let scrollTimeout;

// ===== 初期化：曲リストを表示 =====
function initSongList() {
  songList.innerHTML = "";
  
  songsDatabase.forEach((song, index) => {
    const item = document.createElement("div");
    item.className = "song-item";
    item.innerHTML = `
      <img class="song-item-jacket" src="${song.jacket}" alt="${song.title}">
      <div class="song-item-info">
        <div class="song-item-title">${song.title}</div>
        <div class="song-item-artist">${song.artist}</div>
      </div>
      <div class="song-item-duration">${formatTime(song.duration)}</div>
    `;
    
    item.addEventListener("click", () => {
      playFromSongList(index);
    });
    
    songList.appendChild(item);
  });
}

// ===== 曲リストから単曲再生 =====
function playFromSongList(index) {
  currentPlaylist = [...songsDatabase];
  currentSongIndex = index;
  isShuffled = false;
  loadAndPlaySong();
}

// ===== すべて再生 =====
document.getElementById("playAllBtn").addEventListener("click", () => {
  currentPlaylist = [...songsDatabase];
  currentSongIndex = 0;
  isShuffled = false;
  loadAndPlaySong();
});

// ===== シャッフル再生 =====
document.getElementById("shuffleBtn").addEventListener("click", () => {
  currentPlaylist = shuffleArray([...songsDatabase]);
  currentSongIndex = 0;
  isShuffled = true;
  loadAndPlaySong();
});

// ===== 配列をシャッフル =====
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// ===== 曲を読み込んで再生 =====
async function loadAndPlaySong() {
  const song = currentPlaylist[currentSongIndex];
  
  // 画面切り替え
  songSelectScreen.style.display = "none";
  playerScreen.style.display = "block";
  
  // 曲情報を表示
  jacketEl.src = song.jacket;
  songTitleEl.textContent = song.title;
  artistNameEl.textContent = song.artist;
  
  // 背景を更新
  bgEl.className = "with-image";
  bgEl.style.setProperty("--bg-image", `url(${song.jacket})`);
  
  // 音声ファイルを設定
  audio.src = song.audio;
  slider.max = song.duration;
  
  // 歌詞を表示
  displayLyrics(song.lyrics);
  
  // プレイリスト情報を更新
  updatePlaylistInfo();
  
  // 再生開始
  try {
    await audio.play();
    document.getElementById("playBtn").style.display = "none";
    document.getElementById("pauseBtn").style.display = "block";
  } catch (e) {
    console.error("再生エラー:", e);
  }
}

// ===== 歌詞を表示 =====
function displayLyrics(lyrics) {
  lyricsEl.innerHTML = "";
  
  lyrics.forEach((line, i) => {
    const div = document.createElement("div");
    div.className = "line";
    div.style.color = line.color;
    div.textContent = line.text;
    
    div.addEventListener("click", () => {
      audio.currentTime = line.time;
      if (audio.paused) {
        audio.play();
        document.getElementById("playBtn").style.display = "none";
        document.getElementById("pauseBtn").style.display = "block";
      }
    });
    
    lyricsEl.appendChild(div);
  });
  
  // スクロール位置をリセット
  lyricsEl.scrollTop = 0;
}

// ===== プレイリスト情報を更新 =====
function updatePlaylistInfo() {
  const info = `${currentSongIndex + 1} / ${currentPlaylist.length}`;
  document.getElementById("currentSongIndex").textContent = info;
}

// ===== 時間フォーマット =====
function formatTime(seconds) {
  const totalSeconds = Math.floor(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

// ===== スライダーの進捗を更新 =====
function updateSliderFill(value, max) {
  const percent = (value / max) * 100;
  document.querySelector(".slider-visual").style.setProperty("--progress", `${percent}%`);
}

// ===== UIを更新 =====
function updateUI(currentTime) {
  const song = currentPlaylist[currentSongIndex];
  if (!song) return;
  
  const duration = audio.duration || song.duration;
  
  currentTimeEl.textContent = formatTime(currentTime);
  remainingTimeEl.textContent = "-" + formatTime(duration - currentTime);
  updateSliderFill(currentTime, slider.max);
  
  // 歌詞のハイライト
  song.lyrics.forEach((line, i) => {
    const el = lyricsEl.children[i];
    if (!el) return;
    
    const nextTime = song.lyrics[i + 1]?.time ?? Infinity;
    
    if (currentTime >= line.time && currentTime < nextTime) {
      el.classList.add("active");
      
      if (!userScrolling) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    } else {
      el.classList.remove("active");
    }
  });
}

// ===== スクロール検知 =====
lyricsEl.addEventListener("touchstart", () => {
  userScrolling = true;
  clearTimeout(scrollTimeout);
});

lyricsEl.addEventListener("touchend", () => {
  scrollTimeout = setTimeout(() => { userScrolling = false; }, 1500);
});

lyricsEl.addEventListener("wheel", () => {
  userScrolling = true;
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => { userScrolling = false; }, 1500);
});

// ===== スライダー操作 =====
slider.addEventListener("input", () => {
  const t = parseFloat(slider.value);
  audio.currentTime = t;
  updateUI(t);
});

// ===== 音声再生中の更新 =====
audio.addEventListener("timeupdate", () => {
  slider.value = audio.currentTime;
  updateUI(audio.currentTime);
});

// ===== 曲が終わったら次の曲へ =====
audio.addEventListener("ended", () => {
  if (repeatMode === 2) {
    // 1曲リピート
    audio.currentTime = 0;
    audio.play();
  } else if (currentSongIndex < currentPlaylist.length - 1) {
    // 次の曲へ
    nextSong();
  } else if (repeatMode === 1) {
    // 全曲リピート：最初の曲へ
    currentSongIndex = 0;
    loadAndPlaySong();
  } else {
    // 再生終了
    document.getElementById("pauseBtn").style.display = "none";
    document.getElementById("playBtn").style.display = "block";
  }
});

// ===== 再生・停止ボタン =====
document.getElementById("playBtn").addEventListener("click", async () => {
  try {
    await audio.play();
    document.getElementById("playBtn").style.display = "none";
    document.getElementById("pauseBtn").style.display = "block";
  } catch (e) {
    console.error("再生エラー:", e);
  }
});

document.getElementById("pauseBtn").addEventListener("click", () => {
  audio.pause();
  document.getElementById("pauseBtn").style.display = "none";
  document.getElementById("playBtn").style.display = "block";
});

// ===== 前の曲・次の曲ボタン =====
document.getElementById("prevBtn").addEventListener("click", () => {
  prevSong();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  nextSong();
});

function prevSong() {
  // 再生開始から3秒以内なら前の曲、それ以降なら曲の最初に戻る
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
  } else if (currentSongIndex > 0) {
    currentSongIndex--;
    loadAndPlaySong();
  }
}

function nextSong() {
  if (currentSongIndex < currentPlaylist.length - 1) {
    currentSongIndex++;
    loadAndPlaySong();
  } else if (repeatMode === 1) {
    // 全曲リピート時は最初の曲へ
    currentSongIndex = 0;
    loadAndPlaySong();
  }
}

// ===== リピートモード切り替え =====
const repeatBtn = document.getElementById("repeatBtn");
repeatBtn.addEventListener("click", () => {
  repeatMode = (repeatMode + 1) % 3;
  
  switch (repeatMode) {
    case 0:
      repeatBtn.textContent = "🔁";
      repeatBtn.classList.remove("active");
      break;
    case 1:
      repeatBtn.textContent = "🔁";
      repeatBtn.classList.add("active");
      break;
    case 2:
      repeatBtn.textContent = "🔂";
      repeatBtn.classList.add("active");
      break;
  }
});

// ===== 戻るボタン =====
document.getElementById("backBtn").addEventListener("click", () => {
  audio.pause();
  playerScreen.style.display = "none";
  songSelectScreen.style.display = "block";
  bgEl.className = "";
  document.getElementById("pauseBtn").style.display = "none";
  document.getElementById("playBtn").style.display = "block";
});

// ===== 初期化 =====
audio.addEventListener("loadedmetadata", () => {
  slider.max = audio.duration;
});

// ページ読み込み時に曲リストを表示
initSongList();
