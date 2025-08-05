let gameseq =[];
let userseq=[];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function() {
    if(started ==false) {
        console.log("game is started");
        started = true;

        levelUp();
    }
});
function gameFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}
function userFlash(btn) {
    btn.classList.remove("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level ++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() *3);
    // let randColor = btns [randIdx];  optional54567465
    let btns = ["red", "orange", "blue", "purple"];
    let randBtn = document.querySelector(`.${randColor}`);
    gameseq.push(randColor);
    console.log(gameseq);
    gameFlash(randBtn);
}
function checkAns(idx) {
    let idx = level-1;

    if(userseq[idx]===gameseq[idx]) {
        if(userseq.length == gameseq.length) {
            setTimeout(levelUp ,1000);
        }
    } else {
        h2.innerHTML = `Game over! your score was <b>${level}</b> <br> Press any key to start.`;
        document.querySelector("body").style.color = "red";
        setTimeout(function () {
            document.querySelector("body").style.color = "white";
        }, 150);
        reset();
    }
}

function btnPress (){
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userseq.push(userColor);

    checkAns(userseq.length-1);

}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
} 

function reset () {
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;

}





// let gameseq = [];
// let userseq = [];

// let started = false;
// let level = 0;

// let h2 = document.querySelector("h2");

// document.addEventListener("keypress", function () {
//     if (!started) {
//         console.log("game is started");
//         started = true;
//         levelUp();
//     }
// });

// function gameFlash(btn) {
//     btn.classList.add("userflash");
//     setTimeout(function () {
//         btn.classList.remove("userflash");
//     }, 250);
// }

// function userFlash(btn) {
//     btn.classList.add("userflash");
//     setTimeout(function () {
//         btn.classList.remove("userflash");
//     }, 250);
// }

// function levelUp() {
//     userseq = []; // ✅ fixed case
//     level++;
//     h2.innerText = `Level ${level}`;

//     let btns = ["red", "orange", "blue", "purple"];
//     let randIdx = Math.floor(Math.random() * 4); // ✅ should be 0-3
//     let randColor = btns[randIdx]; // ✅ added this
//     let randBtn = document.querySelector(`.${randColor}`);

//     gameseq.push(randColor);
//     console.log(gameseq);
//     gameFlash(randBtn);
// }

// function checkAns(idx) {
//     if (userseq[idx] === gameseq[idx]) {
//         if (userseq.length === gameseq.length) {
//             setTimeout(levelUp, 1000);
//         }
//     } else {
//         h2.innerHTML = `Game over! your score was <b>${level}</b> <br> Press any key to start.`;
//         document.querySelector("body").style.color = "red";
//         setTimeout(function () {
//             document.querySelector("body").style.color = "white";
//         }, 150);
//         reset();
//     }
// }

// function btnPress() {
//     let btn = this;
//     userFlash(btn);

//     let userColor = btn.getAttribute("id"); // ✅ added let
//     userseq.push(userColor);

//     checkAns(userseq.length - 1);
// }

// let allBtns = document.querySelectorAll(".btn");
// for (let btn of allBtns) {
//     btn.addEventListener("click", btnPress);
// }

// function reset() {
//     started = false;
//     gameseq = [];
//     userseq = [];
//     level = 0;
// }
