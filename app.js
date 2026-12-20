/* ==============================
   ANNIVERSARY COUNTDOWN
============================== */

const anniversaryDate = new Date(
    "2026-12-23T00:00:00+05:30"
);

function startCountdown() {
    const countdown = document.getElementById("countdown");

    function updateCountdown() {
        const now = new Date();
        const difference = anniversaryDate.getTime() - now.getTime();

        if (difference <= 0) {
            countdown.innerHTML = "Happy Anniversary Bandodaaa ❤️";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        countdown.innerHTML =
            `${days} Days ❤️ ${hours} Hours ❤️ ${minutes} Minutes ❤️ ${seconds} Seconds`;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}


/* ==============================
   LOAD PHOTOS AND VIDEOS
============================== */

async function loadMedia() {
    const photoGallery = document.getElementById("photoGallery");
    const videoGallery = document.getElementById("videoGallery");
    const emptyMessage = document.getElementById("emptyMessage");

    try {
        const response = await fetch("media.json");

        if (!response.ok) {
            throw new Error("Unable to load media.json");
        }

        const media = await response.json();

        media.forEach(item => {
            const fileName = item.file;
            const captionText = item.caption || "Our memory ❤️";

            const isVideo = fileName.toLowerCase().endsWith(".mp4");

            if (isVideo) {
                /* VIDEO CARD */

                const card = document.createElement("div");
                card.className = "video-card";

                const video = document.createElement("video");
                video.src = encodeURI(fileName);
                video.controls = true;
                video.preload = "metadata";
                video.playsInline = true;

                const caption = document.createElement("p");
                caption.className = "caption";
                caption.textContent = captionText;

                card.appendChild(video);
                card.appendChild(caption);

                videoGallery.appendChild(card);

            } else {
                /* PHOTO CARD */

                const card = document.createElement("div");
                card.className = "memory-card";

                const image = document.createElement("img");
                image.src = encodeURI(fileName);
                image.alt = captionText;
                image.loading = "lazy";

                const caption = document.createElement("p");
                caption.className = "caption";
                caption.textContent = captionText;

                image.onerror = function () {
                    console.error("Image not found:", fileName);
                    card.style.display = "none";
                };

                card.appendChild(image);
                card.appendChild(caption);

                photoGallery.appendChild(card);
            }
        });

        if (media.length === 0) {
            emptyMessage.hidden = false;
        }

    } catch (error) {
        console.error("Media loading error:", error);
        emptyMessage.hidden = false;
    }
}


/* ==============================
   START WEBSITE
============================== */

document.addEventListener("DOMContentLoaded", function () {
    startCountdown();
    loadMedia();
});
