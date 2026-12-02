const btn1 = document.querySelector('#btn1');
const btn2 = document.querySelector('#btn2'); 
const btn3 = document.querySelector('#btn3'); 

let humanScore = 0;
let computerScore = 0;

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

function handleRound(humanChoice) {
    if (humanScore === 5 || humanScore === 5) return;

    const computerChoice = getComputerChoice();

    console.log(humanChoice, computerChoice);
    

    playRound(humanChoice, computerChoice);

}

function playGame() {
    btn1.addEventListener("click", () => handleRound('Rock'));
    btn2.addEventListener("click", () => handleRound('Paper'));
    btn3.addEventListener("click", () => handleRound('Scissors'));
};

playGame();





