const btn1 = document.querySelector('#btn1');
const btn2 = document.querySelector('#btn2'); 
const btn3 = document.querySelector('#btn3'); 

let humanScore = 0;
let computerScore = 0;
let computerChoice = "";

function getComputerChoice() {
    let n = Math.random();
    
    if (n <= 0.3) {
        return 'Rock';
    } else if (n > 0.3 && n <= 0.6) {
        return 'Paper';
    } else {
        return 'Scissors';
    }
};

function playRound(humanChoice, computerChoice) {
    if (humanChoice == computerChoice) {
        return;
    }

    if (humanChoice == 'Rock') {
        if (computerChoice == 'Scissors') {
            humanScore++;
            return;
        } else {
            computerScore++;
            return;
        }
    }

    if (humanChoice == 'Paper') {
        if (computerChoice == 'Rock') {
            humanScore++;
            return;
        } else {
            computerScore++;
            return;
        }
    }

    if (humanChoice == 'Scissors') {
        if (computerChoice == 'Paper') {
            humanScore++;
            return;
        } else {
            computerScore++;
            return;
        }
    }
};

function playGame() {
    

    btn1.addEventListener("click", () => {
        computerChoice = getComputerChoice();
        console.log(computerChoice);
        playRound('Rock', computerChoice);
    });

    btn2.addEventListener("click", () => {
        computerChoice = getComputerChoice();
        console.log(computerChoice);
        playRound('Paper', computerChoice);
    });

    btn3.addEventListener("click", () => {
        computerChoice = getComputerChoice();
        console.log(computerChoice);
        playRound('Scissors', computerChoice);
    });
};

playGame();




