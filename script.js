/* =========================================
   ELEMENTS
========================================= */

const music = document.getElementById("bgMusic");

const musicToggle = document.getElementById("musicToggle");
const musicHero = document.getElementById("musicHero");
const mainMusic = document.getElementById("mainMusic");

const musicIcon = document.getElementById("musicIcon");

const progressBar = document.getElementById("progressBar");
const currentTime = document.getElementById("currentTime");


/* =========================================
   MUSIC
========================================= */

let musicPlaying = false;


function toggleMusic() {

    if (!musicPlaying) {

        music.play()
            .then(() => {

                musicPlaying = true;

                musicIcon.textContent = "Ⅱ";

                if (mainMusic) {
                    mainMusic.textContent = "Ⅱ";
                }

                if (musicHero) {
                    musicHero.textContent = "Music On  Ⅱ";
                }

            })
            .catch(() => {
                console.log("Music file not found.");
            });

    } else {

        music.pause();

        musicPlaying = false;

        musicIcon.textContent = "▶";

        if (mainMusic) {
            mainMusic.textContent = "▶";
        }

        if (musicHero) {
            musicHero.textContent = "Music Off  ▶";
        }
    }
}


musicToggle.addEventListener("click", toggleMusic);


if (musicHero) {
    musicHero.addEventListener("click", toggleMusic);
}


if (mainMusic) {
    mainMusic.addEventListener("click", toggleMusic);
}


/* =========================================
   MUSIC PROGRESS
========================================= */

music.addEventListener("timeupdate", () => {

    if (!music.duration) return;

    const percentage =
        (music.currentTime / music.duration) * 100;

    progressBar.style.width = `${percentage}%`;

    const minutes =
        Math.floor(music.currentTime / 60);

    const seconds =
        Math.floor(music.currentTime % 60);

    currentTime.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
});


/* =========================================
   OPEN INVITE
========================================= */

const openInvite =
    document.getElementById("openInvite");

openInvite.addEventListener("click", () => {

    document
        .querySelector("section:nth-of-type(2)")
        .scrollIntoView({
            behavior: "smooth"
        });

    if (!musicPlaying) {
        toggleMusic();
    }
});


/* =========================================
   COUNTDOWN
========================================= */

function getNextIndependenceDay() {

    const now = new Date();

    let year = now.getFullYear();

    let target =
        new Date(`August 14, ${year} 00:00:00`);

    if (now >= target) {
        target =
            new Date(`August 14, ${year + 1} 00:00:00`);
    }

    return target;
}


function updateCountdown() {

    const target = getNextIndependenceDay();

    const now = new Date();

    const difference =
        target.getTime() - now.getTime();

    if (difference <= 0) {
        return;
    }

    const days =
        Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

    const hours =
        Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

    const minutes =
        Math.floor(
            (difference / (1000 * 60)) % 60
        );

    const seconds =
        Math.floor(
            (difference / 1000) % 60
        );


    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}


updateCountdown();

setInterval(updateCountdown, 1000);


/* =========================================
   GALLERY
========================================= */

const gallery =
    document.getElementById("gallery");

const nextGallery =
    document.getElementById("nextGallery");

const prevGallery =
    document.getElementById("prevGallery");

const dots =
    document.querySelectorAll(".gallery-dot");


function updateDots(index) {

    dots.forEach((dot, i) => {

        dot.classList.toggle(
            "active",
            i === index
        );

    });
}


nextGallery.addEventListener("click", () => {

    gallery.scrollBy({
        left: 250,
        behavior: "smooth"
    });

});


prevGallery.addEventListener("click", () => {

    gallery.scrollBy({
        left: -250,
        behavior: "smooth"
    });

});


dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        gallery.scrollTo({
            left: index * 250,
            behavior: "smooth"
        });

        updateDots(index);

    });

});


/* =========================================
   SHARE
========================================= */

const shareButtons =
    document.querySelectorAll("[data-share]");


shareButtons.forEach(button => {

    button.addEventListener("click", () => {

        const type =
            button.dataset.share;

        const url =
            encodeURIComponent(window.location.href);

        const text =
            encodeURIComponent(
                "Happy Independence Day Pakistan 🇵🇰"
            );


        if (type === "whatsapp") {

            window.open(
                `https://wa.me/?text=${text}%20${url}`,
                "_blank"
            );

        }


        if (type === "facebook") {

            window.open(
                `https://www.facebook.com/sharer/sharer.php?u=${url}`,
                "_blank"
            );

        }


        if (type === "twitter") {

            window.open(
                `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
                "_blank"
            );

        }

    });

});


/* =========================================
   COPY LINK
========================================= */

const copyLink =
    document.getElementById("copyLink");


copyLink.addEventListener("click", async () => {

    try {

        await navigator.clipboard.writeText(
            window.location.href
        );

        copyLink.querySelector("small").textContent =
            "Copied!";

        setTimeout(() => {

            copyLink.querySelector("small").textContent =
                "Copy Link";

        }, 1500);

    } catch (error) {

        alert("Link copy nahi ho saka.");

    }

});


/* =========================================
   MORE SHARE
========================================= */

const moreShare =
    document.getElementById("moreShare");


moreShare.addEventListener("click", async () => {

    if (navigator.share) {

        await navigator.share({

            title: "Happy Independence Day 🇵🇰",

            text: "Pakistan Zindabad 🇵🇰",

            url: window.location.href

        });

    } else {

        alert(
            "Apne browser ka share/copy option use karein."
        );

    }

});


/* =========================================
   CREATE NOW
========================================= */

document
    .getElementById("createNow")
    .addEventListener("click", () => {

        window.open(
            "https://wa.me/923000000000?text=I%20want%20to%20create%20an%20invitation",
            "_blank"
        );

    });