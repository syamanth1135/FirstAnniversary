/* =====================================
   ANNIVERSARY COUNTDOWN
===================================== */

const anniversaryDate = new Date(
    "2026-12-23T00:00:00+05:30"
);

function startCountdown() {
    const countdown = document.getElementById("countdown");

    function updateCountdown() {
        const now = new Date();
        const difference = anniversaryDate.getTime() - now.getTime();

        if (difference <= 0) {
            countdown.textContent = "Happy Anniversary Bandodaaa ❤️";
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

    updateCountdown();
    setInterval(updateCountdown, 1000);
}


/* =====================================
   LOAD MEDIA FROM YOUR JSON ARRAY
===================================== */

async function loadMedia() {
    const photoGallery = document.getElementById("photoGallery");
    const videoGallery = document.getElementById("videoGallery");
    const emptyMessage = document.getElementById("emptyMessage");

    try {
        const response = await fetch("./media.json");

        if (!response.ok) {
            throw new Error("media.json loading failed: " + response.status);
        }

        const media = await response.json();

        if (!Array.isArray(media)) {
            throw new Error("Your media.json must contain an array");
        }

        let photoCount = 0;
        let videoCount = 0;

        media.forEach(item => {
            if (!item.file) {
                console.warn("Media item missing filename:", item);
                return;
            }

            const filename = item.file;
            const captionText = item.caption || "Our memory ❤️";

            // Encode spaces and special characters in filenames
            const fileURL = "./" + encodeURIComponent(filename)
                .replace(/%2F/gi, "/");

            const isVideo = filename.toLowerCase().endsWith(".mp4");

            if (isVideo) {
                const card = document.createElement("div");
                card.className = "video-card";

                const video = document.createElement("video");
                video.src = fileURL;
                video.controls = true;
                video.preload = "metadata";
                video.playsInline = true;

                video.onerror = function() {
                    console.error("Video file failed to load:", filename);
                    card.innerHTML = "<p>Video could not load: " + captionText + "</p>";
                };

                const caption = document.createElement("p");
                caption.className = "caption";
                caption.textContent = captionText;

                card.appendChild(video);
                card.appendChild(caption);
                videoGallery.appendChild(card);

                videoCount++;

            } else {
                const card = document.createElement("div");
                card.className = "memory-card";

                const image = document.createElement("img");
                image.src = fileURL;
                image.alt = captionText;
                image.loading = "lazy";

                image.onerror = function() {
                    console.error("Image file failed to load:", filename);
                    card.innerHTML = "<p>Image could not load</p>";
                };

                const caption = document.createElement("p");
                caption.className = "caption";
                caption.textContent = captionText;

                card.appendChild(image);
                card.appendChild(caption);
                photoGallery.appendChild(card);

                photoCount++;
            }
        });

        console.log("Photos loaded into gallery:", photoCount);
        console.log("Videos loaded into gallery:", videoCount);

        if (photoCount === 0 && videoCount === 0) {
            emptyMessage.hidden = false;
        } else {
            emptyMessage.hidden = true;
        }

    } catch (error) {
        console.error("Gallery loading error:", error);
        emptyMessage.textContent =
            "Media could not load. Please check media.json and file names.";
        emptyMessage.hidden = false;
    }
}


/* =====================================
   START WEBSITE
===================================== */

document.addEventListener("DOMContentLoaded", function() {
    startCountdown();
    loadMedia();
});
const bgMusic = document.getElementById("bgMusic");

// Start anniversary music ❤️
function startMusic() {
    bgMusic.play().catch(error => {
        console.log("Music playback error:", error);
    });
}

// Start after visitor's first interaction
document.addEventListener("click", startMusic, { once: true });
document.addEventListener("touchstart", startMusic, { once: true });
