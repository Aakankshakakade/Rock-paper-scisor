let buttons = document.querySelectorAll(".options button");

let userText = document.getElementById("userChoice");
let computerText = document.getElementById("computerChoice");
let resultText = document.getElementById("finalResult");

let userScoreText = document.getElementById("userScore");
let computerScoreText = document.getElementById("computerScore");

let resetBtn = document.getElementById("resetBtn");

let choices = ["Rock", "Paper", "Scissor"];

let userScore = 0;
let computerScore = 0;

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        let userChoice = button.dataset.choice;

        let randomIndex = Math.floor(Math.random() * 3);
        let computerChoice = choices[randomIndex];

        userText.textContent = "Your choice: " + userChoice;
        computerText.textContent = "Computer choice: " + computerChoice;

        if(userChoice === computerChoice){
            resultText.textContent = "Result: Draw 🤝";
        }
        else if(
            (userChoice === "Rock" && computerChoice === "Scissor") ||
            (userChoice === "Paper" && computerChoice === "Rock") ||
            (userChoice === "Scissor" && computerChoice === "Paper")
        ){
            resultText.textContent = "Result: You Win 🎉";
            userScore++;
        }
        else{
            resultText.textContent = "Result: Computer Wins 😢";
            computerScore++;
        }

        userScoreText.textContent = userScore;
        computerScoreText.textContent = computerScore;

    });

});
