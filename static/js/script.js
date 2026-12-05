
// PASSWORD UNLOCK

function unlock() {
    const password = document.getElementById("password").value;
    const error = document.getElementById("errorMessage");

    if (password === "061203") {
        error.textContent = "";

        switchScreen("loginScreen", "birthdayScreen");

        createConfetti();

    } else {
        error.textContent = "Wrong date! Try again, Anchal ❤️";

        const input = document.getElementById("password");
        input.value = "";
        input.focus();
    }
}


// SCREEN TRANSITION

function switchScreen(oldScreen, newScreen) {
    document.getElementById(oldScreen).classList.remove("active");

    setTimeout(() => {
        document.getElementById(newScreen).classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, 300);
}


// GIFT OPENING

let giftOpened = false;

function openGift() {
    if (giftOpened) return;

    giftOpened = true;

    const gift = document.getElementById("giftBox");
    const reveal = document.getElementById("giftReveal");
    const hint = document.querySelector(".gift-hint");

    gift.classList.add("opening");

    setTimeout(() => {
        hint.style.display = "none";
        reveal.classList.add("show");
        createConfetti();
    }, 650);
}


// FIRST MEMORY

function showMemory() {
    switchScreen("birthdayScreen", "memoryScreen");
}


// FUTURE CHAPTER BUTTON


function showNext() {
    switchScreen("memoryScreen", "dabraScreen");
}

function showTrust() {
    switchScreen("dabraScreen", "trustScreen");
}

function showApology() {
    switchScreen("trustScreen", "apologyScreen");
}

function showPromise() {
    switchScreen("apologyScreen", "promiseScreen");
}

function showFinalLetter() {
    switchScreen("promiseScreen", "letterScreen");
}


// GRADUALLY REVEAL MESSAGES

function typeMessages(containerId, messages) {
    const container = document.getElementById(containerId);

    container.innerHTML = "";

    let messageIndex = 0;

    function nextMessage() {
        if (messageIndex >= messages.length) return;

        const paragraph = document.createElement("p");
        paragraph.className = "memory-text";
        container.appendChild(paragraph);

        const message = messages[messageIndex];
        let characterIndex = 0;

        const typing = setInterval(() => {
            paragraph.textContent += message[characterIndex];
            characterIndex++;

            if (characterIndex >= message.length) {
                clearInterval(typing);
                messageIndex++;

                setTimeout(nextMessage, 1100);
            }
        }, 28);
    }

    nextMessage();
}


// TRUST MESSAGES

let trustRevealed = false;

function revealTrust() {
    if (trustRevealed) return;

    trustRevealed = true;

    typeMessages("trustMessages", [
        "Tum mujh par apne gharwalon jitna trust karti ho, aur mere liye isse badi baat shayad kuch nahi ho sakti.",
        "Ek waqt tha jab main galat doston ke saath tha. Tumne meri life ko ek better direction di.",
        "Main chahta hoon tumhe hamesha pata rahe ki tumhara trust mere liye bahut precious hai.",
        "Main kabhi jaan-boojhkar tumhara bharosa nahi todna chahta."
    ]);
}


// APOLOGY MESSAGES

let apologyRevealed = false;

function revealApology() {
    if (apologyRevealed) return;

    apologyRevealed = true;

    typeMessages("apologyMessages", [
        "Anchal, humne kabhi-kabhi fights ki hain. Aur main maanta hoon ki kuch fights maine khud shuru ki thi.",
        "Un sab baaton ke liye dil se sorry, jahan meri wajah se tumhe bura laga.",
        "Main ye nahi chahta ki hamari chhoti-chhoti narazgiyan hamari itni purani friendship ke beech aayein.",
        "Tum meri best friend ho, aur main chahta hoon ki hum hamesha ek doosre se khulkar baat kar sakein."
    ]);
}



// FLOATING HEARTS

function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = ["♡", "♥", "💗", "✧"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (7 + Math.random() * 6) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => heart.remove(), 13000);
}

setInterval(createHeart, 900);


// BACKGROUND SPARKLES

function createSparkles() {
    const container = document.getElementById("sparkles");

    for (let i = 0; i < 24; i++) {
        const sparkle = document.createElement("span");

        sparkle.className = "sparkle";
        sparkle.textContent = "✦";

        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.fontSize = (8 + Math.random() * 12) + "px";
        sparkle.style.animationDelay = Math.random() * 3 + "s";

        container.appendChild(sparkle);
    }
}


// CONFETTI EFFECT

function createConfetti() {
    const symbols = ["💗", "✨", "🎀", "💕", "🌸"];

    for (let i = 0; i < 35; i++) {
        const piece = document.createElement("div");

        piece.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-30px";
        piece.style.fontSize = (16 + Math.random() * 16) + "px";
        piece.style.zIndex = "99";
        piece.style.pointerEvents = "none";
        piece.style.transition =
            "transform 2.5s ease-in, opacity 2.5s ease";

        document.body.appendChild(piece);

        requestAnimationFrame(() => {
            piece.style.transform =
                `translateY(${window.innerHeight + 80}px) rotate(${Math.random() * 700}deg)`;
            piece.style.opacity = "0";
        });

        setTimeout(() => piece.remove(), 2700);
    }
}


// START DECORATIONS

createSparkles();
function showLastPage() {
    const currentScreen = document.querySelector(".screen.active");

    if (currentScreen) {
        currentScreen.classList.remove("active");
    }

    document.getElementById("lastScreen").classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

let countdownInterval;

function showCountdownPage() {
    const currentScreen = document.querySelector(".screen.active");

    if (currentScreen) {
        currentScreen.classList.remove("active");
    }

    document.getElementById("countdownScreen").classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    updateCountdown();

    clearInterval(countdownInterval);
    countdownInterval = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
    const targetDate = new Date("2027-01-27T00:00:00+05:30").getTime();
    const distance = targetDate - Date.now();

    if (distance <= 0) {
        document.getElementById("countdown").innerHTML =
            "THE NEXT CHAPTER HAS BEGUN ❤️";
        clearInterval(countdownInterval);
        return;
    }

    document.getElementById("days").textContent =
        Math.floor(distance / 86400000);

    document.getElementById("hours").textContent =
        Math.floor((distance % 86400000) / 3600000);

    document.getElementById("minutes").textContent =
        Math.floor((distance % 3600000) / 60000);

    document.getElementById("seconds").textContent =
        Math.floor((distance % 60000) / 1000);
}
