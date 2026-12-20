/* Anniversary Countdown ❤️ */

const countdown = document.getElementById("countdown");

function updateCountdown() {
    // December 23, 2026, midnight Indian Standard Time
    const targetDate = new Date("2026-12-23T00:00:00+05:30");
    const now = new Date();

    const difference = targetDate - now;

    if (difference <= 0) {
        countdown.innerHTML = "Happy Anniversary Bandodaaa ❤️";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );
    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    countdown.innerHTML =
        `${days} Days ❤️ ${hours} Hours ❤️ ` +
        `${minutes} Minutes ❤️ ${seconds} Seconds`;
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* Load Photos and Videos from media.json */

async function loadGallery() {
    const photoGallery = document.getElementById("photoGallery");
    const videoGallery = document.getElementById("videoGallery");

    try {
        const response = await fetch("./media.json");

        if (!response.ok) {
            throw new Error("Unable to load media.json");
        }

        const mediaItems = await response.json();

        mediaItems.forEach(item => {
            const fileURL = "./" + encodeURIComponent(item.file);
            const isVideo = item.file.toLowerCase().endsWith(".mp4");

            if (isVideo) {
                const card = document.createElement("div");
                card.className = "video-card";

                const video = document.createElement("video");
                video.src = fileURL;
                video.controls = true;
                video.preload = "metadata";
                video.playsInline = true;

                const caption = document.createElement("p");
                caption.textContent = item.caption || "Our beautiful moment ❤️";

                card.appendChild(video);
                card.appendChild(caption);
                videoGallery.appendChild(card);
            } else {
                const card = document.createElement("div");
                card.className = "photo-card";

                const image = document.createElement("img");
                image.src = fileURL;
                image.alt = item.caption || "Our memory ❤️";
                image.loading = "lazy";

                const caption = document.createElement("p");
                caption.textContent = item.caption || "A memory with you ❤️";

                card.appendChild(image);
                card.appendChild(caption);
                photoGallery.appendChild(card);
            }
        });

    } catch (error) {
        console.error("Gallery loading error:", error);
        photoGallery.innerHTML =
            "<p>Our photos are loading with love ❤️ Please refresh.</p>";
    }
}

loadGallery();


/* Background Anniversary Music ❤️ */

const bgMusic = document.getElementById("bgMusic");

if (bgMusic) {
    bgMusic.volume = 0.7;

    function startMusic() {
        bgMusic.play().catch(error => {
            console.log("Music playback:", error);
        });

        document.removeEventListener("click", startMusic);
        document.removeEventListener("touchstart", startMusic);
    }

    // Browser requires a visitor interaction to allow audio
    document.addEventListener("click", startMusic);
    document.addEventListener("touchstart", startMusic);
}
