// These codes store DOM into variables.
let firstDice = document.querySelectorAll(".first-dice");
let secondDice = document.querySelectorAll(".second-dice");
let h1 = document.querySelector("h1");
let p = document.querySelectorAll("p");
let dice = document.querySelector(".dice");
let buttons = document.querySelectorAll("button");

// These codes delares variables.
let diceOne = 0;
let diceTwo = 0;
let jackpot = 0;
let point = 0;
let seconds = 0;
let minutes = 0;
let isTime = false;
let numberOfPlay = 0;

// These codes displays empty dice
for (let i = 0; i < firstDice.length; i++) {
    firstDice[i].style.display = "none";
    firstDice[0].style.display = "flex";
}

for (let i = 0; i < secondDice.length; i++) {
    secondDice[i].style.display = "none";
    secondDice[0].style.display = "flex";
}

// These is the function that determines the value of the dice.
function randomNumber() {
    return Math.floor(Math.random() * 6) + 1;
}

//This function was created to prevent dice from rolling without clicking timer.
function rollDice() {
    if (isTime === true) { // This line of code enables rollDice after timer is clicked.
        roll();
    }
}

function roll() {
    // These codes calls the function that determines the value of dice.
    let diceOne = randomNumber();
    let diceTwo = randomNumber();

    // These codes displays the face of the first dice.
    if (diceOne === 1) {
        for (let i = 0; i < firstDice.length; i++) {
            firstDice[i].style.display = "none";
            firstDice[1].style.display = "flex";
        }
        console.log(1);
    } 
    else if (diceOne === 2) {
        for (let i = 0; i < firstDice.length; i++) {
            firstDice[i].style.display = "none";
            firstDice[2].style.display = "flex";
        }
        console.log(2);
    } 
    else if (diceOne === 3) {
        for (let i = 0; i < firstDice.length; i++) {
            firstDice[i].style.display = "none";
            firstDice[3].style.display = "flex";
        }
        console.log(3);
    } 
    else if (diceOne === 4) {
        for (let i = 0; i < firstDice.length; i++) {
            firstDice[i].style.display = "none";
            firstDice[4].style.display = "flex";
        }
        console.log(4);
    } 
    else if (diceOne === 5) {
        for (let i = 0; i < firstDice.length; i++) {
            firstDice[i].style.display = "none";
            firstDice[5].style.display = "flex";
        }
        console.log(5);
    } 
    else if (diceOne === 6) {
        for (let i = 0; i < firstDice.length; i++) {
            firstDice[i].style.display = "none";
            firstDice[6].style.display = "flex";
        }
        console.log(6);
    } 
    else {
        for (let i = 0; i < firstDice.length; i++) {
            firstDice[i].style.display = "none";
            firstDice[0].style.display = "flex";
        }
        console.log(0);
    }

    // These codes display the face of the second dice.
    if (diceTwo === 1) {
        for (let i = 0; i < secondDice.length; i++) {
            secondDice[i].style.display = "none";
            secondDice[1].style.display = "flex";
        }
        console.log(1);
    } 
    else if (diceTwo === 2) {
        for (let i = 0; i < secondDice.length; i++) {
            secondDice[i].style.display = "none";
            secondDice[2].style.display = "flex";
        }
        console.log(2);
    } 
    else if (diceTwo === 3) {
        for (let i = 0; i < secondDice.length; i++) {
            secondDice[i].style.display = "none";
            secondDice[3].style.display = "flex";
        }
        console.log(3);
    } 
    else if (diceTwo === 4) {
        for (let i = 0; i < secondDice.length; i++) {
            secondDice[i].style.display = "none";
            secondDice[4].style.display = "flex";
        }
        console.log(4);
    } 
    else if (diceTwo === 5) {
        for (let i = 0; i < secondDice.length; i++) {
            secondDice[i].style.display = "none";
            secondDice[5].style.display = "flex";
        }
        console.log(5);
    } 
    else if (diceTwo === 6) {
        for (let i = 0; i < secondDice.length; i++) {
            secondDice[i].style.display = "none";
            secondDice[6].style.display = "flex";
        }
        console.log(6);
    } 
    else {
        for (let i = 0; i < secondDice.length; i++) {
            secondDice[i].style.display = "none";
            secondDice[0].style.display = "flex";
        }
        console.log(0);
    }

    console.log(diceOne, diceTwo);

    // These codes determines the jackpot and points values and messages to be displayed.
    if (diceOne === 6 && diceTwo === 6) {
        jackpot++;
        point += 5;
        p[0].textContent = "...You don hit JACKPOT...";
        p[3].textContent = `Jackpots: ${jackpot}`;
        p[4].textContent = `Point: $${point}`;
        console.log("...You don hit JACKPOT...", jackpot, point);
    } else {
        p[0].textContent = "...Roll am again...";
        console.log("...Roll am again...");
    }
}

function reset() {
    location.reload();
}

// You need to set a timer for the Roll dice Jackpot app.

function startTimer() {
    isTime = true; // This line of code enables rollDice after timer is clicked.
    setInterval(() => {
        seconds++;
        if (seconds > 5) {
            seconds = 0;
            console.log("Time up bro!");
            dice.style.display = "none";
            h1.style.display = "none";
            p[0].style.display = "none";
            p[1].style.display = "none";
            p[2].textContent = "Time up bro!";
            p[2].style.marginTop = "150px";
            for (let i = 3; i < p.length; i++) { 
                if (window.innerWidth < 600) {
                    p[i].style.fontSize = "50px"; 
                } else {
                    p[i].style.fontSize = "70px"; 
                }
            }
            for (let i = 0; i < buttons.length; i++) {
                buttons[i].style.display = "none";
                buttons[0].style.display = "flex";
            }
        }
        p[1].textContent = `Timer: ${seconds} Secs`;
        console.log(seconds)
    }, 1000);

    
    /*  
        This code is meant to stop the game after 5 rounds. it's not working
        numberOfPlay++;
        console.log(numberOfPlay);
        if (numberOfPlay > 5) {
            isTime = false;
        }
    */
}

