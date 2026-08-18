/* =========================================================
   ALYASSIN SOLAR ADVERTISEMENT
   Vanilla JavaScript
   Duration: 40 seconds
========================================================= */


/* =========================================================
   CONFIGURATION
========================================================= */

const CONFIG = {

    // مدة الإعلان الكاملة بالثواني
    duration: 40,

    // هل يعاد الإعلان تلقائياً؟
    loop: false,

    // رقم WhatsApp
    whatsappNumber: "201055264143",

    // إخفاء التحكم بعد هذا الوقت
    controlsHideDelay: 2500

};


/* =========================================================
   SCENES
========================================================= */

const scenes = [

    /* =====================================================
       SCENE 1
       0 - 5
    ====================================================== */

    {
        start: 0,
        end: 5,

        image:
            "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1080&q=90",

        kicker:
            "الياسين للطاقة الشمسية",

        title:
            "طاقة الشمس...",

        subtitle:
            "قوة لمستقبل الزراعة",

        keywords: []
    },


    /* =====================================================
       SCENE 2
       5 - 10
    ====================================================== */

    {
        start: 5,
        end: 10,

        image:
            "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1080&q=90",

        kicker:
            "طاقة موثوقة",

        title:
            "لأن استمرارية العمل",

        subtitle:
            "تحتاج إلى طاقة موثوقة",

        keywords: [
            "مضخات المياه",
            "المعدات الزراعية",
            "المخازن",
            "الإضاءة"
        ]
    },


    /* =====================================================
       SCENE 3
       10 - 20
    ====================================================== */

    {
        start: 10,
        end: 20,

        image:
            "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1080&q=90",

        kicker:
            "خبرة هندسية",

        title:
            "الياسين للطاقة الشمسية",

        subtitle:
            "الحل الذكي للطاقة",

        keywords: [
            "تصميم",
            "تركيب",
            "إنفرتر",
            "لوحات تحكم"
        ],

        shots: [

            "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1080&q=90",

            "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1080&q=90",

            "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1080&q=90",

            "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=1080&q=90",

            "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1080&q=90"
        ]
    },


    /* =====================================================
       SCENE 4
       20 - 28
    ====================================================== */

    {
        start: 20,
        end: 28,

        image:
            "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1080&q=90",

        kicker:
            "حلول مصممة لمشروعك",

        title:
            "نصمم ونركب",

        subtitle:
            "محطات طاقة شمسية تناسب احتياجات مشروعك",

        keywords: [
            "طاقة",
            "زراعة",
            "إنتاج",
            "استدامة"
        ]
    },


    /* =====================================================
       SCENE 5
       28 - 34
    ====================================================== */

    {
        start: 28,
        end: 34,

        image:
            "https://images.unsplash.com/photo-1558449033-3cfef3d4f4e5?auto=format&fit=crop&w=1080&q=90",

        kicker:
            "نرافقك بعد التشغيل",

        title:
            "خبرة",

        subtitle:
            "",

        keywords: [
            "جودة",
            "كفاءة",
            "حلول مستدامة"
        ]
    },


    /* =====================================================
       SCENE 6
       34 - 40
    ====================================================== */

    {
        start: 34,
        end: 40,

        image:
            "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1080&q=90",

        kicker:
            "",

        title:
            "",

        subtitle:
            "",

        keywords: []
    }

];


/* =========================================================
   DOM ELEMENTS
========================================================= */

const loadingScreen =
    document.getElementById("loadingScreen");

const loaderBar =
    document.getElementById("loaderBar");

const loadingText =
    document.getElementById("loadingText");

const startScreen =
    document.getElementById("startScreen");

const startButton =
    document.getElementById("startButton");

const adContainer =
    document.getElementById("adContainer");

const sceneImage =
    document.getElementById("sceneImage");

const sceneContent =
    document.getElementById("sceneContent");

const sceneKicker =
    document.getElementById("sceneKicker");

const sceneTitle =
    document.getElementById("sceneTitle");

const sceneSubtitle =
    document.getElementById("sceneSubtitle");

const sceneKeywords =
    document.getElementById("sceneKeywords");

const sceneIndicator =
    document.getElementById("sceneIndicator");

const lightSweep =
    document.getElementById("lightSweep");

const finalCTA =
    document.getElementById("finalCTA");

const brandLogo =
    document.getElementById("brandLogo");

const controls =
    document.getElementById("controls");

const progressBar =
    document.getElementById("progressBar");

const timeDisplay =
    document.getElementById("timeDisplay");

const playPauseButton =
    document.getElementById("playPauseButton");

const restartButton =
    document.getElementById("restartButton");

const muteButton =
    document.getElementById("muteButton");

const replayButton =
    document.getElementById("replayButton");

const backgroundMusic =
    document.getElementById("backgroundMusic");

const voiceOver =
    document.getElementById("voiceOver");


/* =========================================================
   STATE
========================================================= */

let currentTime = 0;

let isPlaying = false;

let isMuted = false;

let currentSceneIndex = -1;

let animationFrame = null;

let lastFrameTime = null;

let controlsTimer = null;


/* =========================================================
   PRELOAD IMAGES
========================================================= */

function preloadImages() {

    const imageList = [];

    scenes.forEach(scene => {

        if (scene.image) {
            imageList.push(scene.image);
        }

        if (scene.shots) {

            scene.shots.forEach(image => {
                imageList.push(image);
            });

        }

    });

    let loaded = 0;

    const total = imageList.length;

    if (total === 0) {

        finishLoading();

        return;

    }

    imageList.forEach(src => {

        const img = new Image();

        img.onload = () => {

            loaded++;

            const percent =
                Math.round((loaded / total) * 100);

            if (loaderBar) loaderBar.style.width = percent + "%";

            if (loadingText) loadingText.textContent = `جاري تجهيز المشاهد... ${percent}%`;

            if (loaded >= total) {

                setTimeout(
                    finishLoading,
                    500
                );

            }

        };

        img.onerror = () => {

            loaded++;

            if (loaded >= total) {

                finishLoading();

            }

        };

        img.src = src;

    });

}


/* =========================================================
   FINISH LOADING
========================================================= */

function finishLoading() {

    if (loaderBar) loaderBar.style.width = "100%";

    if (loadingText) loadingText.textContent = "الإعلان جاهز";

    setTimeout(() => {

        if (loadingScreen) loadingScreen.classList.add("hidden");

        if (startScreen) startScreen.classList.remove("hidden");

    }, 700);

}


/* =========================================================
   START AD
========================================================= */

async function startAd() {

    if (startScreen) startScreen.classList.add("hidden");

    if (adContainer) adContainer.classList.remove("hidden");

    currentTime = 0;

    isPlaying = true;

    lastFrameTime = performance.now();

    if (replayButton) replayButton.classList.add("hidden");

    if (finalCTA) finalCTA.classList.remove("active");

    updateScene(true);

    if (playPauseButton) playPauseButton.textContent = "❚❚";

    showControls();

    try {

        if (backgroundMusic) {
            backgroundMusic.currentTime = 0;
            await backgroundMusic.play();
        }

    } catch (error) {

        console.log(
            "Music autoplay blocked:",
            error
        );

    }

    try {

        if (voiceOver) {
            voiceOver.currentTime = 0;
            await voiceOver.play();
        }

    } catch (error) {

        console.log(
            "Voice-over unavailable:",
            error
        );

    }

    animationFrame =
        requestAnimationFrame(animationLoop);

}


/* =========================================================
   MAIN TIMELINE
========================================================= */

function animationLoop(timestamp) {

    if (!isPlaying) {

        return;

    }

    if (!lastFrameTime) {

        lastFrameTime = timestamp;

    }

    const delta =
        (timestamp - lastFrameTime) / 1000;

    lastFrameTime = timestamp;

    currentTime += delta;

    if (currentTime >= CONFIG.duration) {

        currentTime =
            CONFIG.duration;

        updateProgress();

        finishAd();

        return;

    }

    updateScene();

    updateProgress();

    animationFrame =
        requestAnimationFrame(animationLoop);

}


/* =========================================================
   UPDATE SCENE
========================================================= */

function updateScene(force = false) {

    let sceneIndex = scenes.findIndex(
        scene =>
            currentTime >= scene.start &&
            currentTime < scene.end
    );

    if (sceneIndex === -1) {

        sceneIndex =
            scenes.length - 1;

    }

    if (
        sceneIndex !== currentSceneIndex ||
        force
    ) {

        currentSceneIndex =
            sceneIndex;

        renderScene(sceneIndex);

    }

    if (
        sceneIndex === 2 &&
        scenes[sceneIndex].shots
    ) {

        updateSceneThreeShots();

    }

}


/* =========================================================
   RENDER SCENE
========================================================= */

function renderScene(index) {

    const scene =
        scenes[index];

    if (index === 5) {

        if (finalCTA) finalCTA.classList.add("active");

        if (sceneContent) sceneContent.style.opacity = "0";

        if (brandLogo) brandLogo.style.opacity = "0";

    } else {

        if (finalCTA) finalCTA.classList.remove("active");

        if (sceneContent) sceneContent.style.opacity = "1";

        if (brandLogo) brandLogo.style.opacity = "0.9";

    }

    if (sceneImage) {
        sceneImage.classList.remove("scene-active");
        sceneImage.style.opacity = "0";

        setTimeout(() => {

            sceneImage.src =
                scene.image;

            sceneImage.style.opacity = "1";

            sceneImage.classList.add(
                "scene-active"
            );

        }, 100);
    }

    if (sceneKicker) sceneKicker.textContent = scene.kicker || "";

    if (sceneTitle) sceneTitle.textContent = scene.title || "";

    if (sceneSubtitle) sceneSubtitle.textContent = scene.subtitle || "";

    if (sceneKeywords) {
        sceneKeywords.innerHTML = "";

        if (scene.keywords) {

            scene.keywords.forEach(
                keyword => {

                    const span =
                        document.createElement("span");

                    span.textContent =
                        keyword;

                    sceneKeywords.appendChild(
                        span
                    );

                }
            );

        }
    }

    if (sceneContent) {
        sceneContent.classList.remove("animate");
        void sceneContent.offsetWidth;
        sceneContent.classList.add("animate");
    }

    if (sceneIndicator) {
        sceneIndicator.textContent =
            `${String(index + 1).padStart(2, "0")} / 06`;
    }

    if (lightSweep) {
        lightSweep.classList.remove("active");
        void lightSweep.offsetWidth;
        lightSweep.classList.add("active");
    }

    if (index === 4) {

        startKeywordAnimation();

    }

}


/* =========================================================
   SCENE 3 SHOTS
========================================================= */

function updateSceneThreeShots() {

    const scene =
        scenes[2];

    const duration =
        scene.end - scene.start;

    const localTime =
        currentTime - scene.start;

    const shotDuration =
        duration / scene.shots.length;

    const shotIndex =
        Math.min(
            Math.floor(localTime / shotDuration),
            scene.shots.length - 1
        );

    const newImage =
        scene.shots[shotIndex];

    if (
        sceneImage &&
        sceneImage.dataset.shotIndex !== String(shotIndex)
    ) {

        sceneImage.dataset.shotIndex =
            String(shotIndex);

        sceneImage.style.opacity = "0";

        setTimeout(() => {

            sceneImage.src =
                newImage;

            sceneImage.style.opacity =
                "1";

        }, 180);

    }

}


/* =========================================================
   SCENE 5 KEYWORDS
========================================================= */

function startKeywordAnimation() {

    const words = [
        "خبرة",
        "جودة",
        "كفاءة",
        "حلول مستدامة"
    ];

    if (!sceneKeywords) return;

    sceneKeywords.innerHTML = "";

    words.forEach(
        (word, index) => {

            const span =
                document.createElement("span");

            span.textContent =
                word;

            span.style.opacity = "0";

            span.style.transform =
                "translateY(10px)";

            span.style.transition =
                "all 0.5s ease";

            sceneKeywords.appendChild(span);

            setTimeout(() => {

                span.style.opacity = "1";

                span.style.transform =
                    "translateY(0)";

            }, index * 650);

        }
    );

}


/* =========================================================
   PROGRESS
========================================================= */

function updateProgress() {

    const percentage =
        (currentTime / CONFIG.duration) * 100;

    if (progressBar) progressBar.style.width = percentage + "%";

    const seconds =
        Math.floor(currentTime);

    const minutes =
        Math.floor(seconds / 60);

    const remainingSeconds =
        seconds % 60;

    if (timeDisplay) {
        timeDisplay.textContent =
            `${String(minutes).padStart(2, "0")}:${String(
                remainingSeconds
            ).padStart(2, "0")}`;
    }

}


/* =========================================================
   PLAY / PAUSE
========================================================= */

function togglePlayPause() {

    if (isPlaying) {

        pauseAd();

    } else {

        playAd();

    }

}


/* =========================================================
   PAUSE
========================================================= */

function pauseAd() {

    isPlaying = false;

    lastFrameTime = null;

    cancelAnimationFrame(
        animationFrame
    );

    if (backgroundMusic) backgroundMusic.pause();

    if (voiceOver) voiceOver.pause();

    if (playPauseButton) playPauseButton.textContent = "▶";

    showControls();

}


/* =========================================================
   PLAY
========================================================= */

async function playAd() {

    if (currentTime >= CONFIG.duration) {

        restartAd();

        return;

    }

    isPlaying = true;

    lastFrameTime =
        performance.now();

    if (playPauseButton) playPauseButton.textContent = "❚❚";

    try {

        if (backgroundMusic) await backgroundMusic.play();

    } catch (error) {

        console.log(error);

    }

    try {

        if (voiceOver) await voiceOver.play();

    } catch (error) {

        console.log(error);

    }

    animationFrame =
        requestAnimationFrame(animationLoop);

    hideControlsLater();

}


/* =========================================================
   RESTART
========================================================= */

function restartAd() {

    cancelAnimationFrame(
        animationFrame
    );

    currentTime = 0;

    currentSceneIndex = -1;

    isPlaying = true;

    if (replayButton) replayButton.classList.add("hidden");

    if (finalCTA) finalCTA.classList.remove("active");

    if (sceneContent) sceneContent.style.opacity = "1";

    if (brandLogo) brandLogo.style.opacity = "0.9";

    if (backgroundMusic) backgroundMusic.currentTime = 0;

    if (voiceOver) voiceOver.currentTime = 0;

    updateScene(true);

    updateProgress();

    if (backgroundMusic) backgroundMusic.play().catch(() => {});

    if (voiceOver) voiceOver.play().catch(() => {});

    lastFrameTime =
        performance.now();

    animationFrame =
        requestAnimationFrame(animationLoop);

}


/* =========================================================
   FINISH AD
========================================================= */

function finishAd() {

    isPlaying = false;

    cancelAnimationFrame(
        animationFrame
    );

    if (backgroundMusic) backgroundMusic.pause();

    if (voiceOver) voiceOver.pause();

    if (finalCTA) finalCTA.classList.add("active");

    if (playPauseButton) playPauseButton.textContent = "▶";

    if (replayButton) replayButton.classList.remove("hidden");

    showControls();

    if (CONFIG.loop) {

        setTimeout(
            restartAd,
            2500
        );

    }

}


/* =========================================================
   MUTE
========================================================= */

function toggleMute() {

    isMuted = !isMuted;

    if (backgroundMusic) backgroundMusic.muted = isMuted;

    if (voiceOver) voiceOver.muted = isMuted;

    if (muteButton) {
        muteButton.textContent =
            isMuted
                ? "🔇"
                : "🔊";
    }

}


/* =========================================================
   CONTROLS VISIBILITY
========================================================= */

function showControls() {

    if (controls) controls.classList.remove("hide");

    clearTimeout(
        controlsTimer
    );

    if (isPlaying) {

        controlsTimer =
            setTimeout(
                hideControls,
                CONFIG.controlsHideDelay
            );

    }

}


function hideControls() {

    if (isPlaying && controls) {

        controls.classList.add(
            "hide"
        );

    }

}


function hideControlsLater() {

    clearTimeout(
        controlsTimer
    );

    controlsTimer =
        setTimeout(
            hideControls,
            CONFIG.controlsHideDelay
        );

}


/* ========================

EVENTS LISTENER (MOUSE / TOUCH / BUTTONS)
========================================================= */

if (adContainer) {
    adContainer.addEventListener("mousemove", showControls);
    adContainer.addEventListener("touchstart", showControls);
}

if (startButton) {
    startButton.addEventListener("click", startAd);
}

if (playPauseButton) {
    playPauseButton.addEventListener("click", togglePlayPause);
}

if (restartButton) {
    restartButton.addEventListener("click", restartAd);
}

if (muteButton) {
    muteButton.addEventListener("click", toggleMute);
}

if (replayButton) {
    replayButton.addEventListener("click", restartAd);
}


/* =========================================================
   WHATSAPP
========================================================= */

const whatsappButton =
    document.getElementById(
        "whatsappButton"
    );

if (whatsappButton) {
    whatsappButton.href =
        `https://wa.me/${CONFIG.whatsappNumber}`;
}


/* =========================================================
   KEYBOARD CONTROLS
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.code === "Space"
        ) {

            event.preventDefault();

            togglePlayPause();

        }

        if (
            event.key.toLowerCase() === "m"
        ) {

            toggleMute();

        }

        if (
            event.key.toLowerCase() === "r"
        ) {

            restartAd();

        }

    }
);


/* =========================================================
   INITIALIZE
========================================================= */

window.addEventListener(
    "load",
    () => {

        preloadImages();

    }
);