const cells = document.querySelectorAll(".cell");
const restartBtn = document.querySelector(".restart");

let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach((cell,index)=>{
    cell.addEventListener("click", ()=>handleClick(cell,index));
});

function handleClick(cell,index){

    if(cell.textContent !== "" || !gameActive){
        return;
    }

    cell.textContent = currentPlayer;

    if(checkWinner()){
        alert(currentPlayer + " Wins!");
        gameActive = false;
        return;
    }

    if(checkDraw()){
        alert("It's a Draw!");
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWinner(){
    return winPatterns.some(pattern=>{
        return pattern.every(index=>{
            return cells[index].textContent === currentPlayer;
        });
    });
}

function checkDraw(){
    return [...cells].every(cell=>cell.textContent !== "");
}

restartBtn.addEventListener("click", restartGame);

function restartGame(){
    cells.forEach(cell=>cell.textContent = "");
    currentPlayer = "X";
    gameActive = true;
}