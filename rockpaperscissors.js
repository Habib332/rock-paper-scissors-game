let user = 0;
let computer = 0;
const rock = document.getElementById('rock');
const paper = document.getElementById('paper');
const scissor = document.getElementById('scissor');
const score = document.getElementById('score');
const choices = ["rock", "paper", "scissor"];
rock.addEventListener('click', () => choice('rock'));
paper.addEventListener('click', () =>choice('paper'));
scissor.addEventListener('click', () =>choice('scissors'));
function choice(userChoice) {
    const compChoice = choices[Math.floor(Math.random() * choices.length)];
    if (userChoice === compChoice) {
        score.textContent = `It's a draw! Computer chose ${compChoice}.`;
    } else if (
        (userChoice === 'rock' && compChoice === 'scissors') ||
        (userChoice === 'paper' && compChoice === 'rock') ||
        (userChoice === 'scissors' && compChoice === 'paper')
    ) {
        score.textContent = `${capitalize(userChoice)} beats ${compChoice}, you won!`;
        user++;
    } else {
        score.textContent = `${capitalize(compChoice)} beats ${userChoice}, computer won!`;
        computer++;
    }
    updateScoreboard();
}
function updateScoreboard() {
    score.innerHTML += `<br><br>User Wins: ${user} | Computer Wins: ${computer}`;
}
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
function refresh() {
    user = 0;
    computer = 0;
    score.innerHTML = ""; 
    updateScoreboard(); 
}