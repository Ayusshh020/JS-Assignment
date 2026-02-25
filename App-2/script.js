class MoleGame {
    constructor() {
        this.score = 0;
        this.timeLeft = 20;
        this.activeHole = null;
        this.isOver = false;
    }
}

let game = new MoleGame();
let timerId, moleId;

function startGame() {
    document.getElementById("displayName").innerText = document.getElementById("pName").value || "Player";
    document.getElementById("setup").style.display = "none";
    document.getElementById("game").style.display = "block";
    
    // Start timers
    timerId = setInterval(countDown, 1000);
    moleId = setInterval(showMole, 800);
}

function showMole() {
    // 1. Remove mole from old hole
    document.querySelectorAll('.hole').forEach(h => h.innerHTML = '');
    
    if (game.timeLeft <= 0) return;

    // 2. Pick random hole
    let randomIdx = Math.floor(Math.random() * 9);
    game.activeHole = randomIdx;
    
    // 3. Create Mole element
    let mole = document.createElement('div');
    mole.className = 'mole up';
    document.getElementById(`h${randomIdx}`).appendChild(mole);
}

function hit(idx) {
    if (idx === game.activeHole && !game.isOver) {
        game.score++;
        document.getElementById("score").innerText = game.score;
        document.getElementById(`h${idx}`).innerHTML = ''; // Hide mole on hit
        game.activeHole = null;
    }
}

function countDown() {
    game.timeLeft--;
    document.getElementById("timeLeft").innerText = game.timeLeft;
    
    if (game.timeLeft <= 0) {
        clearInterval(timerId);
        clearInterval(moleId);
        game.isOver = true;
        alert("Game Over! Your Score: " + game.score);
        document.getElementById("resetBtn").style.display = "inline-block";
    }
}

function restartGame() {
    game = new MoleGame();
    document.getElementById("score").innerText = "0";
    document.getElementById("timeLeft").innerText = "20";
    document.getElementById("resetBtn").style.display = "none";
    startGame();
}