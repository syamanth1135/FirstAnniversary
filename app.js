/* Anniversary date: December 23, 2026, India time */

const anniversaryDate = new Date(
    "2026-12-23T00:00:00+05:30"
);

/* Countdown */

function startCountdown() {

    const countdown = document.getElementById("countdown");

    function update() {

        const now = new Date();
        const difference = anniversaryDate - now;

        if (difference <= 0) {
            countdown.textContent =
                "Happy Anniversary Bandodaaa ❤️";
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

        countdown.textContent =
            `${days} Days ❤️ ${hours} Hours ❤️ ${minutes} Minutes ❤️ ${seconds} Seconds`;
    }

    update();

    setInterval(update, 1000);
}

/* Load Photos and Videos */

async function loadMedia() {

    const photoGallery =
        document.getElementById("photoGallery");

    const videoGallery =
        document.getElementById("videoGallery");

    const emptyMessage =
        document.getElementById("emptyMessage");

    try {

        const response = await fetch("media.json");

        if (!response.ok) {
            throw new Error("media.json not found");
        }

        const media = await response.json();

        /* Photos */

        (media.photos || []).forEach(item => {

            const card = document.createElement("div");
            card.className = "memory-card";

            const image = document.createElement("img");

            image.src = item.src;
            image.alt = item.caption || "Our memory ❤️";
            image.loading = "lazy";

            image.onerror = function () {
                console.error("Photo not found:", item.src);
                card.style.display = "none";
            };

            card.appendChild(image);

            if (item.caption) {

                const caption = document.createElement("p");
                caption.className = "caption";
                caption.textContent = item.caption;

                card.appendChild(caption);
            }

            photoGallery.appendChild(card);
        });

        /* Videos */

        (media.videos || []).forEach(item => {

            const card = document.createElement("div");
            card.className = "video-card";

            const video = document.createElement("video");

            video.src = item.src;
            video.controls = true;
            video.preload = "metadata";
            video.playsInline = true;

            card.appendChild(video);

            if (item.caption) {

                const caption = document.createElement("p");
                caption.className = "caption";
                caption.textContent = item.caption;

                card.appendChild(caption);
            }

            videoGallery.appendChild(card);
        });

        if (
            (media.photos || []).length === 0 &&
            (media.videos || []).length === 0
        ) {
            emptyMessage.hidden = false;
        }

    } catch (error) {

        console.error("Media loading failed:", error);
        emptyMessage.hidden = false;

    }
}

/* Start Website */

document.addEventListener("DOMContentLoaded", function () {

    startCountdown();
    loadMedia();

});
