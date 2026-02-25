class TicTacToe {
    constructor() {
        this.board = Array(9).fill(null); // Empty board
        this.turn = "X"; // First turn
        this.pointsX = 0; // X score
        this.pointsO = 0; // O score
        this.isOver = false;
        
        // All 8 winning patterns
        this.winPaths = [
            [0, 1, 2, "r0"], [3, 4, 5, "r1"], [6, 7, 8, "r2"], // Rows
            [0, 3, 6, "c0"], [1, 4, 7, "c1"], [2, 5, 8, "c2"], // Cols
            [0, 4, 8, "d1"], [2, 4, 6, "d2"]                  // Diagonals
        ];
    }
}

let game = new TicTacToe(); // Create object

// 1. Start Button
function startGame() {
    document.getElementById("nameX").innerText = document.getElementById("p1").value || "X";
    document.getElementById("nameO").innerText = document.getElementById("p2").value || "O";
    document.getElementById("setup").style.display = "none";
    document.getElementById("game").style.display = "block";
}

// 2. Click on Box
function hit(i) {
    if (!game.board[i] && !game.isOver) {
        game.board[i] = game.turn;
        document.querySelectorAll(".cell")[i].innerText = game.turn;
        checkWinner();
        if (!game.isOver) {
            game.turn = (game.turn === "X") ? "O" : "X";
            document.getElementById("status").innerText = game.turn + "'s Turn";
        }
    }
}

// 3. Logic to check win
function checkWinner() {
    for (let path of game.winPaths) {
        let [a, b, c, lineClass] = path;
        if (game.board[a] && game.board[a] === game.board[b] && game.board[a] === game.board[c]) {
            game.isOver = true;
            document.getElementById("strike").className = "strike " + lineClass; // Show Line
            
            // Add Points
            if (game.turn === "X") game.pointsX++;
            else game.pointsO++;
            
            updateScoreboard();
            document.getElementById("status").innerText = game.turn + " Won! 🎉";
            return;
        }
    }
}

function updateScoreboard() {
    document.getElementById("scoreX").innerText = game.pointsX;
    document.getElementById("scoreO").innerText = game.pointsO;
}

// 4. Reset for next round
function nextRound() {
    game.board.fill(null);
    game.isOver = false;
    game.turn = "X";
    document.getElementById("strike").className = "strike"; // Hide line
    document.querySelectorAll(".cell").forEach(c => c.innerText = "");
    document.getElementById("status").innerText = "X's Turn";
}

// 5. Full Restart (Scores zero)
function fullRestart() {
    game.pointsX = 0;
    game.pointsO = 0;
    updateScoreboard();
    nextRound();
}