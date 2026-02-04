const chessboard = document.getElementById("chess");
for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
        const square = document.createElement("div");
        square.classList.add("square");
        if ((row + col) % 2 === 0) {
            square.classList.add("white");
        } else {
            square.classList.add("black");
        }
        square.dataset.row = row;
        square.dataset.col = col;
        chessboard.appendChild(square);
    }
}
const resetButton=document.getElementById("reset-btn");
resetButton.addEventListener("click",resetFunction);
function resetFunction(){
    location.reload();

}
updateTurnDisplay("white");
const board = [
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],

];
board[0][0] = { type: "rook", color: "black" };
board[0][1] = { type: "knight", color: "black" };
board[0][2] = { type: "bishop", color: "black" };
board[0][3] = { type: "queen", color: "black" };
board[0][4] = { type: "king", color: "black" };
board[0][5] = { type: "bishop", color: "black" };
board[0][6] = { type: "knight", color: "black" };
board[0][7] = { type: "rook", color: "black" };
for (let i = 0; i < 8; i++) {
    board[1][i] = { type: "pawn", color: "black" };
    board[6][i] = { type: "pawn", color: "white" };
}
board[7][0] = { type: "rook", color: "white" };
board[7][1] = { type: "knight", color: "white" };
board[7][2] = { type: "bishop", color: "white" };
board[7][3] = { type: "queen", color: "white" };
board[7][4] = { type: "king", color: "white" };
board[7][5] = { type: "bishop", color: "white" };
board[7][6] = { type: "knight", color: "white" };
board[7][7] = { type: "rook", color: "white" };
const pieceSymbols = {
    pawn: { white: "♙", black: "♟" },
    rook: { white: "♖", black: "♜" },
    knight: { white: "♘", black: "♞" },
    bishop: { white: "♗", black: "♝" },
    queen: { white: "♕", black: "♛" },
    king: { white: "♔", black: "♚" },
}
const square = document.querySelectorAll(".square");
for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
        const index = row * 8 + col;
        const squares = square[index];
        const piece = board[row][col];
        if (piece) {
            squares.textContent = pieceSymbols[piece.type][piece.color];


        }
    }
}
function isValidMove(piece, fromRow, fromCol, toRow, toCol) {
    if (piece.type === "rook") {
        return fromRow === toRow || fromCol === toCol;
    } else if (piece.type === "king") {
        return Math.abs(fromRow - toRow) <= 1 && Math.abs(fromCol - toCol) <= 1;
    } else if (piece.type === "bishop") {
        return Math.abs(fromRow - toRow) === Math.abs(fromCol - toCol);

    } else if (piece.type === "knight") {
        return (Math.abs(fromRow - toRow) === 2 && Math.abs(fromCol - toCol) === 1) ||
            (Math.abs(fromRow - toRow) === 1 && Math.abs(fromCol - toCol) === 2);
    } else if (piece.type === "queen") {
        return (fromRow === toRow || fromCol === toCol) || (Math.abs(fromRow - toRow) === Math.abs(fromCol - toCol));
    } else {
        const direction = piece.color === "white" ? -1 : 1;
        const rowDiff = toRow - fromRow;
        const colDiff = Math.abs(toCol - fromCol);
        if (rowDiff === direction && colDiff === 0) {
            if (board[toRow][toCol] === null) {
                return true;
            }
        }

        const startRow = piece.color === "white" ? 6 : 1;
        if (fromRow === startRow && rowDiff === direction * 2 && colDiff === 0) {
            const SecondRow = fromRow + direction;
            if (board[SecondRow][fromCol] === null && board[toRow][toCol] === null) {
                return true;
            }

        } else if (rowDiff === direction && colDiff === 1) {
            if (board[toRow][toCol] !== null && board[toRow][toCol].color !== piece.color) {
                return true;
            }
        }
    }


    return false;
}
function isPathClear(fromRow, fromCol, toRow,toCol) {
    let RowStep = toRow > fromRow ? 1 : (toRow < fromRow ? -1 : 0);
    let ColStep = toCol > fromCol ? 1 : (toCol < fromCol ? -1 : 0);
    let currentRow = fromRow + RowStep;
    let currentCol = fromCol + ColStep;
    while (currentRow !== toRow || currentCol !== toCol) {
        if (board[currentRow][currentCol] !== null) {
            return false;
        }
        currentRow += RowStep;
        currentCol += ColStep;
    }
    return true;
}


for (let i = 0; i < square.length; i++) {
    square[i].addEventListener("click", onSquareClick);
}
let selectedSquare = null;
let selectedPieceCol = null;
let selectedPieceRow = null;
let currentTurn = "white";
function updateTurnDisplay(currentTurn) {
    const turnDisplay = document.getElementById("turn-display");
    turnDisplay.textContent = "Current Turn:" + currentTurn;
}
function onSquareClick(event) {
    const clickedRow = parseInt(event.target.dataset.row);
    const clickedCol = parseInt(event.target.dataset.col);

    if (selectedSquare) {
        selectedSquare.style.border = '';
    }


    event.target.style.border = '3px solid red';
    selectedSquare = event.target;

    if (selectedPieceRow === null) {

        if (board[clickedRow][clickedCol] !== null) {
            if (board[clickedRow][clickedCol].color !== currentTurn) {

                return;
            }
            selectedPieceRow = clickedRow;
            selectedPieceCol = clickedCol;



        }
    } else {

        const piece = board[selectedPieceRow][selectedPieceCol];
        const movingPiece = board[clickedRow][clickedCol];
        if (movingPiece !== null && movingPiece.color === piece.color) {
            alert("you cannot capture your own piece");
            return;
        }
        if (!isValidMove(piece, selectedPieceRow, selectedPieceCol, clickedRow, clickedCol)) {
            alert("Invalid Move");
            return;
        }
        if (piece.type === "rook" || piece.type === "bishop" || piece.type === "queen") {
            if (!isPathClear(selectedPieceRow, selectedPieceCol, clickedRow, clickedCol)) {
                alert("Path is not clear");
                return;
            }
        }
        board[clickedRow][clickedCol] = piece;
        board[selectedPieceRow][selectedPieceCol] = null;
        square[clickedRow * 8 + clickedCol].textContent = pieceSymbols[piece.type][piece.color];
        square[selectedPieceRow * 8 + selectedPieceCol].textContent = '';

        if (currentTurn === "white") {
            currentTurn = "black";
        } else {
            currentTurn = "white";
        }




        updateTurnDisplay(currentTurn);

        selectedPieceRow = null;
        selectedPieceCol = null;
        console.log("Piece moved");
    }
}