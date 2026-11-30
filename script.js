/* =========================================================
   ELEMENTS
========================================================= */

const hearts = document.getElementById("hearts");

const overlay = document.getElementById("overlay");

const startBtn = document.getElementById("startBtn");

const yes1 = document.getElementById("yes1");

const yes2 = document.getElementById("yes2");

const noBtn = document.getElementById("noBtn");

const popup1 = document.getElementById("popup1");

const popup2 = document.getElementById("popup2");

const landing = document.getElementById("landing");

const final = document.getElementById("final");

const typing = document.getElementById("typing");

const loveBtn = document.getElementById("loveBtn");

const letterOverlay =
    document.getElementById("letterOverlay");

const closeLetter =
    document.getElementById("closeLetter");

const heartStepBtn =
    document.getElementById("heartStepBtn");

const videoOverlay =
    document.getElementById("videoOverlay");

const closeVideo =
    document.getElementById("closeVideo");

const specialVideo =
    document.getElementById("specialVideo");

const videoCountdown =
    document.getElementById("videoCountdown");

const videoLoading =
    document.querySelector(".video-loading");

const photoBtn =
    document.getElementById("photoBtn");

const photoOverlay =
    document.getElementById("photoOverlay");

const photoFlow =
    document.getElementById("photoFlow");

const photoQuestion =
    document.getElementById("photoQuestion");

const closePhotos =
    document.getElementById("closePhotos");

const specialPhotoBtn =
    document.getElementById("specialPhotoBtn");

const cautionOverlay =
    document.getElementById("cautionOverlay");

const cautionCountdown =
    document.getElementById("cautionCountdown");

const specialPhotoOverlay =
    document.getElementById("specialPhotoOverlay");

const closeSpecialPhoto =
    document.getElementById("closeSpecialPhoto");

const backgroundMusic =
    document.getElementById("backgroundMusic");

const canvas =
    document.getElementById("confetti");

const ctx =
    canvas
        ? canvas.getContext("2d")
        : null;



/* =========================================================
   MUSIC
========================================================= */

const MUSIC_VOLUME = 0.55;

let musicFadeTimer = null;


function startMusic() {

    if (!backgroundMusic) {
        return;
    }

    backgroundMusic.volume =
        MUSIC_VOLUME;

    const promise =
        backgroundMusic.play();

    if (promise) {

        promise.catch(() => {

            console.log(
                "Browser blocked automatic music playback."
            );

        });

    }

}


function fadeMusicOut(duration = 1200) {

    if (!backgroundMusic) {
        return;
    }

    clearInterval(
        musicFadeTimer
    );

    const startVolume =
        backgroundMusic.volume;

    const steps = 30;

    const stepTime =
        duration / steps;

    let step = 0;

    musicFadeTimer =
        setInterval(() => {

            step++;

            backgroundMusic.volume =
                Math.max(
                    0,
                    startVolume -
                    (
                        startVolume *
                        step /
                        steps
                    )
                );

            if (
                step >= steps
            ) {

                clearInterval(
                    musicFadeTimer
                );

                backgroundMusic.volume = 0;

                backgroundMusic.pause();

            }

        }, stepTime);

}


function fadeMusicIn(duration = 1500) {

    if (!backgroundMusic) {
        return;
    }

    clearInterval(
        musicFadeTimer
    );

    backgroundMusic.volume = 0;

    const promise =
        backgroundMusic.play();

    if (promise) {

        promise.catch(() => {});

    }

    const steps = 30;

    const stepTime =
        duration / steps;

    let step = 0;

    musicFadeTimer =
        setInterval(() => {

            step++;

            backgroundMusic.volume =
                Math.min(
                    MUSIC_VOLUME,
                    MUSIC_VOLUME *
                    step /
                    steps
                );

            if (
                step >= steps
            ) {

                clearInterval(
                    musicFadeTimer
                );

                backgroundMusic.volume =
                    MUSIC_VOLUME;

            }

        }, stepTime);

}


/* =========================================================
   FIRST CLICK STARTS MUSIC
========================================================= */

if (startBtn) {

    startBtn.addEventListener(
        "click",
        startMusic,
        {
            once: true
        }
    );

}



/* =========================================================
   FLOATING HEARTS
========================================================= */

function createHeart() {

    if (!hearts) {
        return;
    }

    const heart =
        document.createElement("div");

    heart.className =
        "heart";

    const symbols = [
        "❤️",
        "💕",
        "💖",
        "💗",
        "💘",
        "💝"
    ];

    heart.textContent =
        symbols[
            Math.floor(
                Math.random() *
                symbols.length
            )
        ];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        15 +
        Math.random() * 25 +
        "px";

    heart.style.animationDuration =
        5 +
        Math.random() * 7 +
        "s";

    hearts.appendChild(
        heart
    );

    setTimeout(() => {

        heart.remove();

    }, 13000);

}


setInterval(
    createHeart,
    450
);



/* =========================================================
   LANDING → POPUP 1
========================================================= */

if (startBtn) {

    startBtn.addEventListener(
        "click",
        () => {

            overlay.style.display =
                "block";

            popup1.classList.add(
                "show"
            );

        }
    );

}



/* =========================================================
   POPUP 1 → POPUP 2
========================================================= */

if (yes1) {

    yes1.addEventListener(
        "click",
        () => {

            popup1.classList.remove(
                "show"
            );

            setTimeout(() => {

                popup2.classList.add(
                    "show"
                );

            }, 300);

        }
    );

}



/* =========================================================
   NO BUTTON
========================================================= */

const funnyMessages = [

    "Nice try 😂",

    "Nope 😭",

    "You can't escape 😏",

    "Wrong button 🤭",

    "Try again 👀",

    "I saw that 😤",

    "Absolutely not 😂",

    "The button said NO 😭"

];


function moveNoButton() {

    const message =
        funnyMessages[
            Math.floor(
                Math.random() *
                funnyMessages.length
            )
        ];

    noBtn.textContent =
        message;

    const x =
        Math.random() * 180 - 90;

    const y =
        Math.random() * 120 - 60;

    noBtn.style.transform =
        `translate(${x}px, ${y}px)`;

}


if (noBtn) {

    noBtn.addEventListener(
        "mouseenter",
        moveNoButton
    );

    noBtn.addEventListener(
        "touchstart",
        moveNoButton
    );

}



/* =========================================================
   POPUP 2 → FINAL PAGE
========================================================= */

if (yes2) {

    yes2.addEventListener(
        "click",
        () => {

            popup2.classList.remove(
                "show"
            );

            overlay.style.display =
                "none";

            landing.style.display =
                "none";

            final.style.display =
                "flex";

            heartExplosion();

            startConfetti();

            typeMessage();

        }
    );

}



/* =========================================================
   HEART EXPLOSION
========================================================= */

function heartExplosion() {

    const symbols = [
        "❤️",
        "💕",
        "💖",
        "💗",
        "💘",
        "✨"
    ];

    for (
        let i = 0;
        i < 60;
        i++
    ) {

        const heart =
            document.createElement("div");

        heart.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];

        heart.style.position =
            "fixed";

        heart.style.left =
            "50%";

        heart.style.top =
            "50%";

        heart.style.fontSize =
            18 +
            Math.random() * 25 +
            "px";

        heart.style.zIndex =
            "999";

        heart.style.pointerEvents =
            "none";

        document.body.appendChild(
            heart
        );

        const x =
            (
                Math.random() -
                0.5
            ) * 700;

        const y =
            (
                Math.random() -
                0.5
            ) * 600;

        heart.animate(

            [
                {
                    transform:
                        "translate(-50%, -50%) scale(1)",

                    opacity: 1
                },

                {
                    transform:
                        `translate(${x}px, ${y}px) scale(0)`,

                    opacity: 0
                }
            ],

            {
                duration: 1600,

                easing:
                    "cubic-bezier(.2,.8,.3,1)"
            }

        );

        setTimeout(() => {

            heart.remove();

        }, 1700);

    }

}



/* =========================================================
   TYPEWRITER
========================================================= */

function typeMessage() {

    const message =
`You really are my Bruce Lee. ❤️

Out of all the people in the world,
somehow you became one of my favorite humans.

You make ordinary moments feel special.

And yes...

you are officially allowed to stay here. 😌💕

Now there's one more little surprise waiting for you...`;

    typing.textContent = "";

    let index = 0;


    function write() {

        if (
            index <
            message.length
        ) {

            typing.textContent +=
                message[index];

            index++;

            setTimeout(
                write,
                30
            );

        }

    }


    write();

}



/* =========================================================
   OPEN LETTER
========================================================= */

if (loveBtn) {

    loveBtn.addEventListener(
        "click",
        () => {

            letterOverlay.classList.add(
                "open"
            );

            heartExplosion();

        }
    );

}



/* =========================================================
   CLOSE LETTER
========================================================= */

if (closeLetter) {

    closeLetter.addEventListener(
        "click",
        () => {

            letterOverlay.classList.remove(
                "open"
            );

        }
    );

}



/* =========================================================
   VIDEO
========================================================= */

let countdownTimer = null;


if (heartStepBtn) {

    heartStepBtn.addEventListener(
        "click",
        openVideo
    );

}


function openVideo() {

    letterOverlay.classList.remove(
        "open"
    );

    videoOverlay.classList.add(
        "show"
    );

    specialVideo.pause();

    specialVideo.currentTime = 0;

    fadeMusicOut(1200);

    videoCountdown.textContent =
        "Something special is coming... ❤️";

    startVideoCountdown();

}



/* =========================================================
   VIDEO COUNTDOWN
========================================================= */

function startVideoCountdown() {

    clearInterval(
        countdownTimer
    );

    let seconds = 5;

    videoCountdown.textContent =
        `Your little surprise begins in ${seconds}...`;


    countdownTimer =
        setInterval(() => {

            seconds--;


            if (
                seconds > 0
            ) {

                videoCountdown.textContent =
                    `Your little surprise begins in ${seconds}...`;

            } else {

                clearInterval(
                    countdownTimer
                );

                videoCountdown.textContent =
                    "For you ❤️";

                playVideo();

            }

        }, 1000);

}



/* =========================================================
   PLAY VIDEO
========================================================= */

function playVideo() {

    specialVideo.currentTime = 0;

    specialVideo.volume = 0;

    const promise =
        specialVideo.play();


    if (promise) {

        promise
            .then(() => {

                if (videoLoading) {

                    videoLoading.style.display =
                        "none";

                }

                fadeVideoAudioIn();

            })
            .catch(() => {

                videoCountdown.textContent =
                    "Tap the play button to start ❤️";

            });

    }

}



/* =========================================================
   VIDEO AUDIO FADE IN
========================================================= */

function fadeVideoAudioIn() {

    const duration = 1500;

    const steps = 30;

    const stepTime =
        duration / steps;

    let step = 0;


    const timer =
        setInterval(() => {

            step++;

            specialVideo.volume =
                Math.min(
                    1,
                    step / steps
                );


            if (
                step >= steps
            ) {

                clearInterval(
                    timer
                );

                specialVideo.volume = 1;

            }

        }, stepTime);

}



/* =========================================================
   VIDEO ENDED
========================================================= */

if (specialVideo) {

    specialVideo.addEventListener(
        "ended",
        () => {

            clearInterval(
                countdownTimer
            );

            videoOverlay.classList.remove(
                "show"
            );

            setTimeout(() => {

                fadeMusicIn(1500);

                letterOverlay.classList.add(
                    "open"
                );

            }, 500);

        }
    );

}



/* =========================================================
   CLOSE VIDEO
========================================================= */

if (closeVideo) {

    closeVideo.addEventListener(
        "click",
        () => {

            clearInterval(
                countdownTimer
            );

            specialVideo.pause();

            videoOverlay.classList.remove(
                "show"
            );

            setTimeout(() => {

                fadeMusicIn(1500);

                letterOverlay.classList.add(
                    "open"
                );

            }, 400);

        }
    );

}



/* =========================================================
   PHOTO FLOW
========================================================= */

if (photoBtn) {

    photoBtn.addEventListener(
        "click",
        openPhotoFlow
    );

}


function openPhotoFlow() {

    letterOverlay.classList.remove(
        "open"
    );

    photoOverlay.classList.add(
        "show"
    );

    photoFlow.classList.remove(
        "frozen"
    );

    photoQuestion.classList.remove(
        "show"
    );


    /*
       Restart CSS animation cleanly.
    */

    photoFlow.style.animation =
        "none";

    void photoFlow.offsetWidth;

    photoFlow.style.animation =
        "";


    /*
       Let the photo sequence
       play before freezing.
    */

    setTimeout(() => {

        freezePhotoFlow();

    }, 14000);

}



/* =========================================================
   FREEZE PHOTO FLOW
========================================================= */

function freezePhotoFlow() {

    photoFlow.classList.add(
        "frozen"
    );


    setTimeout(() => {

        photoQuestion.classList.add(
            "show"
        );

    }, 1000);

}



/* =========================================================
   CLOSE PHOTO FLOW
========================================================= */

if (closePhotos) {

    closePhotos.addEventListener(
        "click",
        () => {

            photoOverlay.classList.remove(
                "show"
            );

            photoFlow.classList.remove(
                "frozen"
            );

            photoQuestion.classList.remove(
                "show"
            );


            setTimeout(() => {

                letterOverlay.classList.add(
                    "open"
                );

            }, 400);

        }
    );

}



/* =========================================================
   SPECIAL PHOTO BUTTON
========================================================= */

if (specialPhotoBtn) {

    specialPhotoBtn.addEventListener(
        "click",
        startCaution
    );

}



/* =========================================================
   CAUTION COUNTDOWN
========================================================= */

function startCaution() {

    cautionOverlay.classList.add(
        "show"
    );

    let number = 3;

    cautionCountdown.textContent =
        number;


    const timer =
        setInterval(() => {

            number--;


            if (
                number > 0
            ) {

                cautionCountdown.textContent =
                    number;

            } else {

                clearInterval(
                    timer
                );

                cautionCountdown.textContent =
                    "❤️";


                setTimeout(() => {

                    cautionOverlay.classList.remove(
                        "show"
                    );

                    showSpecialPhoto();

                }, 800);

            }

        }, 1000);

}



/* =========================================================
   SPECIAL PHOTO
========================================================= */

function showSpecialPhoto() {

    photoOverlay.classList.remove(
        "show"
    );

    specialPhotoOverlay.classList.add(
        "show"
    );

    heartExplosion();

    startConfetti();

}



/* =========================================================
   CLOSE SPECIAL PHOTO
========================================================= */

if (closeSpecialPhoto) {

    closeSpecialPhoto.addEventListener(
        "click",
        () => {

            specialPhotoOverlay.classList.remove(
                "show"
            );


            setTimeout(() => {

                letterOverlay.classList.add(
                    "open"
                );

            }, 400);

        }
    );

}



/* =========================================================
   CONFETTI
========================================================= */

let confettiPieces = [];


function resizeCanvas() {

    if (!canvas) {
        return;
    }

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

}


resizeCanvas();


window.addEventListener(
    "resize",
    resizeCanvas
);


function startConfetti() {

    if (
        !canvas ||
        !ctx
    ) {
        return;
    }


    confettiPieces = [];


    for (
        let i = 0;
        i < 160;
        i++
    ) {

        confettiPieces.push({

            x:
                Math.random() *
                canvas.width,

            y:
                -Math.random() *
                canvas.height,

            size:
                5 +
                Math.random() *
                8,

            speed:
                2 +
                Math.random() *
                4,

            rotation:
                Math.random() *
                Math.PI,

            rotationSpeed:
                -0.1 +
                Math.random() *
                0.2,

            color:
                [
                    "#ff4f95",
                    "#ffcc00",
                    "#ffffff",
                    "#ff7eb3",
                    "#8be9fd",
                    "#c8ff9e"
                ][
                    Math.floor(
                        Math.random() * 6
                    )
                ]

        });

    }


    animateConfetti();

}



function animateConfetti() {

    if (
        !canvas ||
        !ctx
    ) {
        return;
    }


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    confettiPieces.forEach(
        (piece) => {

            piece.y +=
                piece.speed;

            piece.rotation +=
                piece.rotationSpeed;


            if (
                piece.y >
                canvas.height
            ) {

                piece.y = -20;

                piece.x =
                    Math.random() *
                    canvas.width;

            }


            ctx.save();


            ctx.translate(
                piece.x,
                piece.y
            );


            ctx.rotate(
                piece.rotation
            );


            ctx.fillStyle =
                piece.color;


            ctx.fillRect(
                -piece.size / 2,
                -piece.size / 2,
                piece.size,
                piece.size
            );


            ctx.restore();

        }
    );


    requestAnimationFrame(
        animateConfetti
    );

}



/* =========================================================
   RANDOM SPARKLES
========================================================= */

setInterval(() => {

    const sparkle =
        document.createElement("div");

    sparkle.textContent =
        "✨";

    sparkle.style.position =
        "fixed";

    sparkle.style.left =
        Math.random() * 100 + "vw";

    sparkle.style.top =
        Math.random() * 100 + "vh";

    sparkle.style.fontSize =
        12 +
        Math.random() * 20 +
        "px";

    sparkle.style.pointerEvents =
        "none";

    sparkle.style.zIndex =
        "2";


    document.body.appendChild(
        sparkle
    );


    sparkle.animate(

        [
            {
                opacity: 0,

                transform:
                    "scale(.2)"
            },

            {
                opacity: 1,

                transform:
                    "scale(1.3)"
            },

            {
                opacity: 0,

                transform:
                    "scale(.2)"
            }
        ],

        {
            duration: 1500
        }

    );


    setTimeout(() => {

        sparkle.remove();

    }, 1500);


}, 700);