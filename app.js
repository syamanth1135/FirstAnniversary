async function loadMedia() {
    const gallery = document.getElementById("gallery");
    const videos = document.getElementById("videos");

    gallery.innerHTML = "";
    videos.innerHTML = "";

    try {
        const response = await fetch("./media.json");

        if (!response.ok) {
            throw new Error("media.json could not be loaded");
        }

        const mediaItems = await response.json();

        mediaItems.forEach(item => {
            // Files are uploaded in the repository root
            const file = item.file.replace(/^media\//, "");

            // Encode spaces and special characters in filenames
            const fileURL = "./" + encodeURI(file);

            const extension = file.split(".").pop().toLowerCase();

            const videoExtensions = ["mp4", "webm", "ogg", "mov"];

            const card = document.createElement("div");
            card.className = "media-card";

            if (videoExtensions.includes(extension)) {
                const video = document.createElement("video");

                video.controls = true;
                video.preload = "metadata";
                video.playsInline = true;
                video.style.width = "100%";
                video.style.height = "auto";
                video.style.display = "block";

                const source = document.createElement("source");
                source.src = fileURL;

                if (extension === "mp4") {
                    source.type = "video/mp4";
                } else if (extension === "webm") {
                    source.type = "video/webm";
                } else if (extension === "ogg") {
                    source.type = "video/ogg";
                }

                video.appendChild(source);

                video.addEventListener("error", function () {
                    card.innerHTML = "Unable to play video. Please check video format.";
                });

                card.appendChild(video);
                videos.appendChild(card);

            } else {
                const image = document.createElement("img");

                image.src = fileURL;
                image.alt = "Our beautiful memory ❤️";
                image.loading = "lazy";
                image.style.width = "100%";
                image.style.height = "auto";
                image.style.display = "block";

                image.onerror = function () {
                    console.error("Image failed:", fileURL);
                };

                card.appendChild(image);
                gallery.appendChild(card);
            }
        });

    } catch (error) {
        console.error("Media loading error:", error);
        gallery.innerHTML = "Unable to load memories. Please refresh.";
    }
}

function startCountdown() {
    const countdown = document.getElementById("countdown");

    if (!countdown) return;

    const anniversaryDate = new Date("2026-12-23T00:00:00+05:30");

    function updateCountdown() {
        const now = new Date();
        const difference = anniversaryDate - now;

        if (difference <= 0) {
            countdown.innerHTML = "Happy 1st Anniversary ❤️";
            return;
        }

        const days = Math.floor(difference / 86400000);
        const hours = Math.floor((difference / 3600000) % 24);
        const minutes = Math.floor((difference / 60000) % 60);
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
