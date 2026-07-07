document.addEventListener("DOMContentLoaded", () => {
  const bearCards = document.querySelectorAll(".bear-card");
  const playBtn = document.querySelector(".play-btn");
  const nextBtn = document.querySelector(".next-btn");
  const prevBtn = document.querySelector(".prev-btn");
  const nowPlayingText = document.querySelector(".track-title");
  const liveTag = document.querySelector(".live-tag");

  const audio = new Audio();
  let currentPlaylist = [];
  let currentIndex = 0;
  let isPlaying = false;

  // 🎵 Mood-based local playlists
  const playlists = {
    Sad: [
      {
        name: "2:32am – Wisanga",
        url: "assets/music/Sad Free/2_32am-Wisanga.mp3",
      },
      {
        name: "Cloud Wonder – DopeCat",
        url: "assets/music/Sad Free/Cloud_Wonder-DopeCat.mp3",
      },
      {
        name: "Friendship – Wooll",
        url: "assets/music/Sad Free/Friendship-Wooll.mp3",
      },
      {
        name: "Full Foon – Fisanga",
        url: "assets/music/Sad Free/Full_Foon-Fisanga.mp3",
      },
      {
        name: "Lonely Nights – Yasumu",
        url: "assets/music/Sad Free/Lonely_Nights-Yasumu.mp3",
      },
      {
        name: "Spring Moon – Mum Child",
        url: "assets/music/Sad Free/Spring_Moon-Mum_Child.mp3",
      },
      {
        name: "Steeples and Clouds – Mum Mhild",
        url: "assets/music/Sad Free/Steeples_and_Clouds-Mum-Child.mp3",
      },
      {
        name: "Under The Rain – Migfus",
        url: "assets/music/Sad Free/Under_The_Rain-Migfus.mp3",
      },
    ],

    Happy: [
      {
        name: "Afternoon - Migfus",
        url: "assets/music/Happy Free/Afternoon-Migfus.mp3",
      },
      {
        name: "Cozy Places - Yokonap",
        url: "assets/music/Happy Free/Cozy_Places-Yokonap.mp3",
      },
      {
        name: "Straight Chillin - Brayden Deal",
        url: "assets/music/Happy Free/Straight_Chillin-Brayden-Deal.mp3",
      },
      {
        name: "Summer Sound - Migfus",
        url: "assets/music/Happy Free/Summer_Sound-Migfus.mp3",
      },
      {
        name: "The Cleaner - Night Drift",
        url: "assets/music/Happy Free/The_Cleaner-Night-Drift.mp3",
      },
    ],

    Chill: [
      {
        name: "Lavender - Movediz",
        url: "assets/music/Chill Free/Lavender-Movediz.mp3",
      },
      {
        name: "Coffee Shop - Soundroll",
        url: "assets/music/Chill Free/Coffee_Shop-Soundroll.mp3",
      },
      {
        name: "Glory Hotel - Migfus",
        url: "assets/music/Chill Free/Glory_Hotel-Migfus.mp3",
      },
      {
        name: "Goodnight Lofi - Migfus",
        url: "assets/music/Chill Free/Goodnight_Lofi-Migfus.mp3",
      },
      {
        name: "Lofi Background - Lofidreams99",
        url: "assets/music/Chill Free/Lofi_Background-Lofidreams99.mp3",
      },
      {
        name: "Heady Aroma - Pecan Pie",
        url: "assets/music/Chill Free/Heady_Aroma-Pecan-Pie.mp3",
      },
      {
        name: "Pina Colada - Sensho",
        url: "assets/music/Chill Free/Pina_Colada-Sensho.mp3",
      },
      {
        name: "Dull Lofi - Migfus",
        url: "assets/music/Chill Free/Dull_Lofi-Migfus.mp3",
      },
    ],
  }; // ← CLOSE the playlists object properly

  function playTrack(index) {
    const track = currentPlaylist[index];
    if (!track) return;

    audio.src = track.url;

    // 🔁 Auto-play next track when current ends
    audio.onended = () => {
      currentIndex = (currentIndex + 1) % currentPlaylist.length;
      playTrack(currentIndex);
    };

    audio.play();
    isPlaying = true;
    playBtn.textContent = "⏸";
    document.querySelector(".track-name").textContent = `“${track.name}”`;

    liveTag.style.display = "none"; // hide live tag for local files
  }

  // 🧸 Setup each bear card
  bearCards.forEach((card) => {
    const sprite = card.querySelector(".sprite");

    card.addEventListener("mouseenter", () => {
      sprite.style.display = "none";
      const noteImg = document.createElement("img");
      noteImg.src = "assets/music_note.png";
      noteImg.alt = "Music Note";
      noteImg.classList.add("hover-note");
      noteImg.style.width = "50px";
      noteImg.style.height = "50px";
      noteImg.style.marginBottom = "0.1rem";
      card.insertBefore(noteImg, card.children[0]);
    });

    card.addEventListener("mouseleave", () => {
      sprite.style.display = "block";
      const noteImg = card.querySelector(".hover-note");
      if (noteImg) noteImg.remove();
    });

    card.addEventListener("click", () => {
      const mood = card.querySelector("p").textContent;
      currentPlaylist = playlists[mood];
      currentIndex = 0;
      playTrack(currentIndex);
    });
  });

  // ▶⏸ toggle
  playBtn.addEventListener("click", () => {
    if (!currentPlaylist.length) return;

    if (isPlaying) {
      audio.pause();
      isPlaying = false;
      playBtn.textContent = "▶";
    } else {
      audio.play();
      isPlaying = true;
      playBtn.textContent = "⏸";
    }
  });

  // ⏭ next
  nextBtn.addEventListener("click", () => {
    if (!currentPlaylist.length) return;
    currentIndex = (currentIndex + 1) % currentPlaylist.length;
    playTrack(currentIndex);
  });

  // ⏮ previous
  prevBtn.addEventListener("click", () => {
    if (!currentPlaylist.length) return;
    currentIndex =
      (currentIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
    playTrack(currentIndex);
  });
});
