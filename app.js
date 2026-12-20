/* ==============================
   ANNIVERSARY COUNTDOWN
============================== */

// December 23, 2026 at midnight Indian time
const anniversaryDate = new Date(
    "2026-12-23T00:00:00+05:30"
);

function startCountdown() {

    const countdownElement =
        document.getElementById("countdown");

    function updateCountdown() {

        const now = new Date();

        const difference =
            anniversaryDate.getTime() - now.getTime();

        if (difference <= 0) {

            countdownElement.innerHTML =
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

        countdownElement.innerHTML =
            `${days} Days ❤️ ${hours} Hours ❤️
             ${minutes} Minutes ❤️ ${seconds} Seconds`;
    }

    updateCountdown();

    setInterval(updateCountdown, 1000);
}


/* ==============================
   LOAD PHOTOS AND VIDEOS
============================== */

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
            throw new Error("Could not load media.json");
        }

        const media = await response.json();

        /* Load Photos */

        (media.photos || []).forEach(item => {

            const card = document.createElement("div");

            card.className = "memory-card";

            const image = document.createElement("img");

            image.src = item.src;

            image.alt =
                item.caption || "Our beautiful memory";

            image.loading = "lazy";

            card.appendChild(image);

            if (item.caption) {

                const caption =
                    document.createElement("p");

                caption.className = "caption";

                caption.textContent = item.caption;

                card.appendChild(caption);
            }

            photoGallery.appendChild(card);

        });


        /* Load Videos */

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

                const caption =
                    document.createElement("p");

                caption.className = "caption";

                caption.textContent = item.caption;

                card.appendChild(caption);
            }

            videoGallery.appendChild(card);

        });


        /* Show Message If No Media */

        if (
            (media.photos || []).length === 0 &&
            (media.videos || []).length === 0
        ) {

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

document.addEventListener("DOMContentLoaded", () => {

    startCountdown();

    loadMedia();

});
