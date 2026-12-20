document.addEventListener("DOMContentLoaded", function () {
    loadMedia();
    startCountdown();
});

// Load Photos and Videos from media.json
async function loadMedia() {

    const gallery = document.getElementById("gallery");
    const videos = document.getElementById("videos");

    try {

        const response = await fetch("media.json");

        if (!response.ok) {
            throw new Error("Could not load media.json");
        }

        const mediaItems = await response.json();

        gallery.innerHTML = "";
        videos.innerHTML = "";

        const seenFiles = new Set();

        mediaItems.forEach(function (item) {

            const file = item.file || item.src || item.name;

            if (!file || seenFiles.has(file)) {
                return;
            }

            seenFiles.add(file);

            const path = "media/" + file;

            const extension = file
                .split(".")
                .pop()
                .toLowerCase();

            const videoExtensions = [
                "mp4",
                "webm",
                "ogg",
                "mov"
            ];

            const card = document.createElement("div");

            card.className = "media-card";

            // Video Files
            if (videoExtensions.includes(extension)) {

                const video = document.createElement("video");

                video.src = path;

                video.controls = true;

                video.preload = "metadata";

                video.playsInline = true;

                video.onerror = function () {
                    card.innerHTML =
                        "<p>Unable to load this video 🎥</p>";
                };

                card.appendChild(video);

                videos.appendChild(card);

            }

            // Photo Files
            else {

                const image = document.createElement("img");

                image.src = path;

                image.alt = "Our beautiful memory ❤️";

                image.loading = "lazy";

                image.onerror = function () {
                    image.alt = "Image could not be loaded";
                };

                card.appendChild(image);

                gallery.appendChild(card);

            }

        });

        if (gallery.children.length === 0) {

            gallery.innerHTML =
                "<p>No photos found yet ❤️</p>";

        }

        if (videos.children.length === 0) {

            videos.innerHTML =
                "<p>No videos found yet 🎥</p>";

        }

    }

    catch (error) {

        console.error("Media loading error:", error);

        gallery.innerHTML =
            "<p>Unable to load photos. Please check media.json.</p>";

        videos.innerHTML =
            "<p>Unable to load videos. Please check media.json.</p>";

    }

}

// Anniversary Countdown
function startCountdown() {

    const countdown = document.getElementById("countdown");

    if (!countdown) {
        return;
    }

    const targetDate = new Date(
        "2026-12-23T00:00:00+05:30"
    );

    function updateCountdown() {

        const now = new Date();

        const difference =
            targetDate.getTime() - now.getTime();

        if (difference <= 0) {

            countdown.innerHTML =
                "Happy 1st Anniversary ❤️";

            return;

        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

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
            days + " Days " +
            hours + " Hours " +
            minutes + " Minutes " +
            seconds + " Seconds ❤️";

    }

    updateCountdown();

    setInterval(updateCountdown, 1000);

}