/* =========================
   PASSWORD
========================= */

let entered = "";
const password = "12345678";

function press(num){

    if(entered.length >= 8) return;

    entered += num;

    updateDots();

    if(entered.length === 8){

        setTimeout(()=>{

            if(entered === password){

                showScene("dateScreen");

                setTimeout(()=>{
                    showScene("loadingScreen");
                },3000);

                setTimeout(()=>{
                    showScene("envelopeScreen");
                },7500);

            }else{

                entered = "";
                updateDots();

                alert("Wrong Password ❌");

            }

        },300);

    }

}

function updateDots(){

    const dots =
    document.querySelectorAll(".dots span");

    dots.forEach((dot,index)=>{

        if(index < entered.length){
            dot.classList.add("active");
        }else{
            dot.classList.remove("active");
        }

    });

}

/* ====
=====================
   SCENE CHANGE
========================= */

function showScene(id){

    document
    .querySelectorAll(".scene")
    .forEach(scene=>{

        scene.classList.remove("active");

    });

    document
    .getElementById(id)
    .classList.add("active");

}

/* =========================
   ENVELOPE OPEN
========================= */

function openEnvelope(){

    document
    .querySelector(".envelope")
    .classList.add("open");

    setTimeout(()=>{

        showScene("greetingScreen");

    },3000);

}

/* =========================
   PHOTO → GREETING
========================= */

function showGreeting(){

    showScene("greetingScreen");

    startTyping();

}

/* =========================
   TYPING MESSAGE
========================= */

const birthdayMessage = `

Happy Birthday Sulthan 💜

You are not just a brother,
you are a best friend,
a supporter,
and a wonderful person.

May your life be filled with
happiness, success,
good health and endless smiles.

Enjoy your special day 🎂✨

`
;

function startTyping(){

    const area =
    document.getElementById(
        "messageText"
    );

    area.innerHTML = "";

    let i = 0;

    const typing =
    setInterval(()=>{

        area.innerHTML +=
        birthdayMessage.charAt(i);

        i++;

        if(i >= birthdayMessage.length){

            clearInterval(typing);

        }

    },35);

}
let current = 0;

const photos =
document.querySelectorAll(".photo-card");

function nextPhoto(){

    photos[current]
    .classList.remove("active");

    current++;

    if(current >= photos.length){
        current = 0;
    }

    photos[current]
    .classList.add("active");

}
/* =========================
   COUNTDOWN
========================= */

function showCountdown(){

    showScene("countScreen");

    let count = 3;

    const countEl =
    document.getElementById(
        "countNumber"
    );

    countEl.innerHTML = count;

    const timer =
    setInterval(()=>{

        count--;

        if(count >= 0){

            countEl.innerHTM
L = count;

        }else{

            clearInterval(timer);

            showScene("cakeScreen");

        }

    },1000);

}

/* =========================
   CAKE CLICK
========================= */

document.addEventListener("click",(e)=>{

    if(e.target.closest(".big-cake")){

        createBlast();

        setTimeout(()=>{

            showScene("finalScreen");

            createHearts();

            createConfetti();

        },1500);

    }

});

/* =========================
   CAKE BLAST
========================= */

function createBlast(){

    for(let i=0;i<100;i++){

        const spark =
        document.createElement("div");

        spark.innerHTML = "✨";

        spark.style.position =
        "fixed";

        spark.style.left = "50%";
        spark.style.top = "50%";

        spark.style.fontSize =
        "30px";

        spark.style.zIndex =
        "9999";

        document.body.appendChild(
            spark
        );

        const x =
        (Math.random()-0.5)*1200;

        con
st y =
        (Math.random()-0.5)*1200;

        spark.animate([

            {
                transform:
                "translate(0,0)",
                opacity:1
            },

            {
                transform:
                `translate(${x}px,${y}px)`,
                opacity:0
            }

        ],{

            duration:1500

        });

        setTimeout(()=>{

            spark.remove();

        },1500);

    }

}

/* =========================
   HEARTS
========================= */

function createHearts(){

    setInterval(()=>{

        const heart =
        document.createElement("div");

        const emojis =

        [
            "💜",
            "❤️",
            "🎂",
            "🎈",
            "🎉",
            "✨"
        ];

        heart.innerHTML =

        emojis[
            Math.floor(
                Math.random()
                * emojis.length
            )
        ];

        heart.style.position =
        "fixed";

        heart.style.left =
        Math.ra
ndom()*100 + "vw";

        heart.style.bottom =
        "-50px";

        heart.style.fontSize =
        (20 + Math.random()*30)
        + "px";

        heart.style.zIndex =
        "9999";

        heart.style.animation =
        "floatHeart 6s linear";

        document.body.appendChild(
            heart
        );

        setTimeout(()=>{

            heart.remove();

        },6000);

    },250);

}

/* =========================
   CONFETTI
========================= */

function createConfetti(){

    for(let i=0;i<180;i++){

        const confetti =
        document.createElement("div");

        confetti.style.position =
        "fixed";

        confetti.style.width =
        "10px";

        confetti.style.height =
        "10px";

        confetti.style.left =
        Math.random()*100 + "vw";

        confetti.style.top =
        "-20px";

        const colors = [

            "#ffffff",
            "#ec4899",
            "#c084fc",
            "#f9a8d4"

        ];

        confetti.style.backg
round =

        colors[
            Math.floor(
                Math.random()*4
            )
        ];

        confetti.style.zIndex =
        "9999";

        confetti.style.animation =
        `fall ${3 + Math.random()*3}s linear`;

        document.body.appendChild(
            confetti
        );

        setTimeout(()=>{

            confetti.remove();

        },7000);

    }

}

/* =========================
   ANIMATION CSS
========================= */

const style =
document.createElement("style");

style.innerHTML = `

@keyframes floatHeart{

0%{
transform:translateY(0);
opacity:0;
}

20%{
opacity:1;
}

100%{
transform:translateY(-110vh);
opacity:0;
}

}

@keyframes fall{

0%{
transform:translateY(0)
rotate(0deg);
}

100%{
transform:translateY(110vh)
rotate(720deg);
}

}

`;

document.head.appendChild(style);

