/* ===================================
   TOMMS_FASHIONS SCRIPT
=================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       AUTOPLAY MUSIC
    ========================== */

    const music = document.getElementById("bgMusic");

    if (music) {

        music.volume = 0.4;

        const playMusic = () => {
            music.play().catch(() => {});
        };

        playMusic();

        document.addEventListener(
            "click",
            playMusic,
            { once: true }
        );

        document.addEventListener(
            "touchstart",
            playMusic,
            { once: true }
        );
    }

    /* ==========================
       SCROLL REVEAL
    ========================== */

    const cards =
    document.querySelectorAll(".card");

    const observer =
    new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show-card");

            }

        });

    },{
        threshold:0.15
    });

    cards.forEach(card=>{

        card.classList.add("hidden-card");

        observer.observe(card);

    });

    /* ==========================
       FLOATING RANDOM EFFECT
    ========================== */

    cards.forEach(card=>{

        const randomDelay =
        Math.random() * 4;

        const randomDuration =
        4 + Math.random() * 4;

        card.style.animationDelay =
        `${randomDelay}s`;

        card.style.animationDuration =
        `${randomDuration}s`;

    });

});


/* ===================================
   PARALLAX MOUSE
=================================== */

document.addEventListener("mousemove",(e)=>{

    const x =
    (window.innerWidth / 2 - e.clientX) / 60;

    const y =
    (window.innerHeight / 2 - e.clientY) / 60;

    const board =
    document.querySelector(".board");

    if(board){

        board.style.transform =
        `translate(${x}px, ${y}px)`;

    }

});


/* ===================================
   TILT EFFECT
=================================== */

const cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect =
        card.getBoundingClientRect();

        const x =
        e.clientX - rect.left;

        const y =
        e.clientY - rect.top;

        const rotateY =
        ((x / rect.width) - 0.5) * 8;

        const rotateX =
        ((y / rect.height) - 0.5) * -8;

        card.style.transform =
        `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.03)
        `;
    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform = "";

    });

});


/* ===================================
   SMOOTH PAGE LOAD
=================================== */

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});


/* ===================================
   SCRAPBOOK SPARKLES
=================================== */

function createSparkle(){

    const sparkle =
    document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.style.left =
    Math.random() * window.innerWidth + "px";

    sparkle.style.top =
    Math.random() * document.body.scrollHeight + "px";

    sparkle.style.animationDuration =
    (3 + Math.random()*4) + "s";

    document.body.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },7000);

}

setInterval(createSparkle,1500);


/* ===================================
   BUTTON ANIMATION
=================================== */

const buttons =
document.querySelectorAll("button");

buttons.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform =
        "translateY(-3px) scale(1.05)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform =
        "translateY(0) scale(1)";

    });

});


/* ===================================
   BACK TO TOP
=================================== */

window.addEventListener("scroll",()=>{

    const header =
    document.querySelector("header");

    if(!header) return;

    if(window.scrollY > 50){

        header.style.opacity = "0.95";

    }else{

        header.style.opacity = "1";

    }

});