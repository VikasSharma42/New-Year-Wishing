// ===================================
// HAPPY NEW YEAR WEBSITE - JAVASCRIPT
// ===================================

// 1. Background music controls

const music = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

const musicIcon = document.getElementById("musicIcon");

const musicLabel = document.getElementById("musicLabel");


musicButton.addEventListener("click", async function () {

    if (music.paused) {

        try {

            await music.play();

            musicButton.setAttribute("aria-pressed", "true");

            musicIcon.textContent = "♫";

            musicLabel.textContent = "Pause music";

        } catch (error) {

            musicLabel.textContent = "Add music.mp3";

            alert(
                'Please add your music file named music.mp3 in the website folder.'
            );

        }

    } else {

        music.pause();

        musicButton.setAttribute("aria-pressed", "false");

        musicIcon.textContent = "♫";

        musicLabel.textContent = "Play our song";

    }

});


// 2. Smooth scrolling for navigation buttons

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// 3. Console confirmation

console.log("Happy New Year Surprise Website Loaded Successfully! ❤️");