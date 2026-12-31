
const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");
const starsContainer = document.getElementById("stars");

const countButton = document.getElementById("countButton");
const ageNumber = document.getElementById("ageNumber");
const ageMessage = document.getElementById("ageMessage");

const letterButton = document.getElementById("letterButton");
const secretLetter = document.getElementById("secretLetter");

let counting = false;

// CREATE BACKGROUND STARS
function createStars() {
    for (let i = 0; i < 45; i++) {
        const star = document.createElement("span");

        star.classList.add("star");
        star.textContent = "✦";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.fontSize = (Math.random() * 10 + 5) + "px";
        star.style.animationDelay = Math.random() * 3 + "s";

        starsContainer.appendChild(star);
    }
}

// OPEN ORIGINAL SURPRISE
surpriseButton.addEventListener("click", function () {
    surpriseMessage.classList.remove("hidden");

    surpriseButton.textContent = "Surprise Opened 💜";
    surpriseButton.disabled = true;

    surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// OPEN SECRET LETTER
letterButton.addEventListener("click", function () {

    secretLetter.classList.remove("hidden");

    letterButton.textContent = "Letter Opened ❤️";
    letterButton.disabled = true;

    secretLetter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

// SPEAK THE AGE
function speakAge(age) {
    return new Promise((resolve) => {

        if (!("speechSynthesis" in window)) {
            setTimeout(resolve, 1000);
            return;
        }

        speechSynthesis.cancel();

        const words = new SpeechSynthesisUtterance(
            age === 20
                ? "TWENTY! Happy birthday Hlonishiwe!"
                : age + (age === 1
                    ? " year old!"
                    : " years old!")
        );

        words.rate = 1.05;
        words.pitch = 1.5;
        words.volume = 1;

        words.onend = resolve;
        words.onerror = resolve;

        speechSynthesis.speak(words);
    });
}

// CREATE BIRTHDAY CONFETTI
function createConfetti() {

    const symbols = ["💜", "💙", "✨", "🎉", "⭐"];

    for (let i = 0; i < 100; i++) {

        const particle = document.createElement("span");

        particle.className = "confetti";

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = Math.random() * 100 + "vw";
        particle.style.animationDelay = Math.random() * 1.5 + "s";

        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 5000);
    }
}

// COUNT FROM 1 TO 20
countButton.addEventListener("click", async function () {

    if (counting) return;

    counting = true;

    countButton.disabled = true;
    countButton.textContent = "Here we go! 🎉";

    for (let age = 1; age <= 20; age++) {

        ageNumber.textContent = age;

        ageMessage.textContent = age === 20
            ? "SHE'S FINALLY 20!!! 🎂"
            : age + (age === 1 ? " year old!" : " years old!");

        await speakAge(age);

        await new Promise(resolve =>
            setTimeout(resolve, 200)
        );
    }

    document.querySelector(".age-celebration")
        .classList.add("celebration-mode");

    ageMessage.textContent =
        "HAPPY 20TH BIRTHDAY, HLONISHIWE! 💜🎂";

    countButton.textContent = "20 YEARS OF GREATNESS! 💙";

    createConfetti();

});

// START BACKGROUND ANIMATION
createStars();
// OPEN MEMORY GALLERY
const galleryButton = document.getElementById("galleryButton");
const galleryContent = document.getElementById("galleryContent");

galleryButton.addEventListener("click", function () {

    galleryContent.classList.remove("hidden");

    galleryButton.textContent = "Memories Unlocked 💜";
    galleryButton.disabled = true;

    galleryContent.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});