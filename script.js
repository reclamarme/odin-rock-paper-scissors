// initialize variables in the global scope to track the players score
let humanScore = 0;
let computerScore = 0;

// get computer choice
let getComputerChoice = () => {
    let choice = Math.floor((Math.random() * 3) + 1);

    switch (choice) {
        case 1:
            return "rock";
            break;
        
        case 2:
            return "paper";
            break;

        case 3:
            return "scissors";
            break;
        
        default:
            return "rock";
            break;
    }
};

console.log(getComputerChoice());

// get human choice
let getHumanChoice = () => {
    let choice = parseInt(prompt("Enter 1 for rock, 2 for paper and 3 for scissors: "));
    
    switch (choice) {
        case 1:
            return "rock";
            break;
        
        case 2:
            return "paper";
            break;

        case 3:
            return "scissors";
            break;
        
        default:
            return "rock";
            break;
    }
};

console.log(getHumanChoice());

