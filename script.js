'use strict';

// Generates a random number between 1 and 20
let secretNumber = Math.trunc(Math.random() * 20 + 1);

// Inital score set to 20
let score = 20;

// Inital highscore, will be updated when it is above 0.
let highscore = 0;

/*
Instead of writing document.querySelector('.message').textContent = ...
repeatedly, you just call displayMessage('Some text'). 
*/
const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

///// Again Event Listener /////

/*
Selects the "Again" button.
Adds a click event listener to reset the game when clicked.
*/
document.querySelector('.again').addEventListener('click', function () {
  // Generates a new secret number for the next game.
  secretNumber = Math.trunc(Math.random() * 20 + 1);

  //  Resets the score to 20.
  score = 20;

  // Updates the score display on the page.
  document.querySelector('.score').textContent = score;

  // Updates the message to tell the user to start guessing.
  displayMessage('Start guessing...');

  // Clears the input field where the user enters guesses.
  document.querySelector('.guess').value = '';

  // Resets the background color back to dark gray.
  document.querySelector('body').style.backgroundColor = '#222';

  // Hides the previous secret number by setting it back to “?”.
  document.querySelector('.number').textContent = '?';

  // Resets the width of the number box to 15rem.
  document.querySelector('.number').style.width = '15rem';
});

///// Check Event Listener /////

/*
Selects the "Check" button.
Adds a click event listener to check the player's guess
*/
document.querySelector('.check').addEventListener('click', function () {
  /* 
  Gets the number the player typed into the input box.
  Converts it from string → number.
  */
  const guess = Number(document.querySelector('.guess').value);

  // When there is no input
  // If the input is empty ('') or 0, shows “No number!”.
  if (!guess) {
    displayMessage('No number!');

    // when player wins
    // If the guess equals the secret number:
    // Shows “Correct Number!”.
  } else if (guess === secretNumber) {
    displayMessage('Correct Number!');

    // Reveals the secret number.
    document.querySelector('.number').textContent = secretNumber;

    // Changes the background color to green to celebrate the win.
    document.querySelector('body').style.backgroundColor = '#60b347';

    // Makes the number box bigger for visual effect.
    document.querySelector('.number').style.width = '30rem';

    // If the current score is higher than the previous highscore, update it.
    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }

    //when guess is wrong
  } else if (guess !== secretNumber) {
    // If the player still has more than 1 point left:
    if (score > 1) {
      // Uses a ternary operator to display either “Too high” or “Too low”.
      displayMessage(guess > secretNumber ? 'Too high' : 'Too low');

      // Decreases the score by 1.
      score--;

      // Updates the score on the page.
      document.querySelector('.score').textContent = score;

      // If the score reaches 0:
    } else {
      // Shows “You lost the game”.
      displayMessage('You lost the game');

      // Sets score display to 0.
      document.querySelector('.score').textContent = 0;
    }
  }
});
