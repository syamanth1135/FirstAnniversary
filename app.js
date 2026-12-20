async function loadMedia() {
    try {
        const response = await fetch("./media.json");

        if (!response.ok) {
            throw new Error("Could not load media.json");
        }

        const mediaItems = await response.json();

        const gallery = document.getElementById("gallery");
        const videos = document.getElementById("videos");

        gallery.innerHTML = "";
        videos.innerHTML = "";

        const loadedFiles = new Set();

        mediaItems.forEach(item => {
            const file = item.file.replace(/^media\//, "");

            if (loadedFiles.has(file)) {
                return;
            }

            loadedFiles.add(file);

            const extension = file.split(".").pop().toLowerCase();

            const videoExtensions = ["mp4", "webm", "ogg", "mov"];

            const card = document.createElement("div");
            card.className = "media-card";

            if (item.type === "video" || videoExtensions.includes(extension)) {
                const video = document.createElement("video");

                video.src = "./" + file;
                video.controls = true;
                video.preload = "metadata";
                video.playsInline = true;

                card.appendChild(video);
                videos.appendChild(card);
            } else {
                const image = document.createElement("img");

                image.src = "./" + file;
                image.alt = "Our beautiful memory";
                image.loading = "lazy";

                image.onerror = function () {
                    console.error("Image not found:", image.src);
                };

                card.appendChild(image);
                gallery.appendChild(card);
            }
        });

    } catch (error) {
        console.error("Error loading memories:", error);
    }
}

function startCountdown() {
    const countdown = document.getElementById("countdown");

    const anniversaryDate = new Date("2026-12-23T00:00:00+05:30");

    function updateCountdown() {
        const now = new Date();
        const difference = anniversaryDate - now;

        if (difference <= 0) {
            countdown.innerHTML = `
                <div class="countdown-item">
                    <span>Happy 1st Anniversary ❤️</span>
                </div>
            `;
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        countdown.innerHTML = `
            <div class="countdown-item">
                <span>${days}</span>
                <small>Days</small>
            </div>

            <div class="countdown-item">
                <span>${hours}</span>
                <small>Hours</small>
            </div>

            <div class="countdown-item">
                <span>${minutes}</span>
                <small>Minutes</small>
            </div>

            <div class="countdown-item">
                <span>${seconds}</span>
                <small>Seconds</small>
            </div>
        `;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

document.addEventListener("DOMContentLoaded", function () {
    loadMedia();
    startCountdown();
});
