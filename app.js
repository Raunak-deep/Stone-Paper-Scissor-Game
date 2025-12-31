let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorepara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

// Sound elements
const clickSound = document.getElementById("click-sound");
const winSound = document.getElementById("win-sound");
const loseSound = document.getElementById("lose-sound");
const drawSound = document.getElementById("draw-sound");

function playSound(result) {
    if (result === "click") {
        clickSound.currentTime = 0;
        clickSound.play();
    } else if (result === "win") {
        winSound.currentTime = 0;
        winSound.play();
    } else if (result === "lose") {
        loseSound.currentTime = 0;
        loseSound.play();
    } else if (result === "draw") {
        drawSound.currentTime = 0;
        drawSound.play();
    }
}

const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorepara.innerText = userScore;
        msg.innerText = `You Win!🤩 Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        playSound("win");
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lose!😥 ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
        playSound("lose");
    }
}

const playGame = (userChoice) => {
    const compChoice = genCompChoice();
    if (userChoice === compChoice) {
        msg.innerText = "It's a Draw!🤝 Play again";
        msg.style.backgroundColor = "rgba(0, 0, 0, 0.6)";
        playSound("draw");
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        }
        else if (userChoice === "paper") {
            userWin = compChoice === "rock" ? true : false;
        }
        else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        playSound("click");
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

