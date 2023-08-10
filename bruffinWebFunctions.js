//dark mode button
function darkMode() {
    const themeMode = document.getElementById("themeMode").innerHTML
    if (themeMode === "Dark") {
        document.getElementById("themeMode").innerHTML = "Light"
        var element = document.body
        element.classList.toggle("dark-mode")
    }
    else {
        document.getElementById("themeMode").innerHTML = "Dark"
        var element = document.body
        element.classList.toggle("dark-mode")
    }
}
//toggleDarkness.onclick = darkMode;
//age automation for my "About Me" page 
function setAge() {
    const dob = new Date("12/16/2008");
    const today = new Date();
    var dif = (today - dob);
    var years = Math.floor(dif / 31536000000);
    document.getElementById("Age").innerHTML = years;
}
//automatically changing Oreo's age
function oreoAge() {
    const dob = new Date("6/12/2020");
    const today = new Date();
    var dif = (today - dob);
    var dogyears = Math.floor(dif / 31536000000);
    document.getElementById("Dog-age").innerHTML = dogyears;
}
//ROCK, PAPER, SCISSORS CODE (HANDLE WITH CAUTION!)
document.addEventListener('DOMContentLoaded', () => {
    const rockButton = document.getElementById('rock');
    const paperButton = document.getElementById('paper');
    const scissorsButton = document.getElementById('scissors');
    rockButton.addEventListener('click', () => {
        rps('rock');
    });
    paperButton.addEventListener('click', () => {
        rps('paper');
    });
    scissorsButton.addEventListener('click', () => {
        rps('scissors');
    });
    intializeStats();
});
function rps(userChoice) {
    let pastTense = {
        win: "won",
        loss: "lost",
        draw: "drew"
    };
    const elements = {
        comRocks: document.getElementById("comRocks"),
        comPapers: document.getElementById("comPapers"),
        comScissors: document.getElementById("comScissors"),
        sendOutput: document.getElementById("output")
    };
    const gameChoices = ["rock", "paper", "scissors"]
    const secureRandomIndex = generateSecureRandomIndex(gameChoices.length);
    const computerChose = gameChoices[secureRandomIndex];
    const choiceElements = {
        rock: elements.comRocks,
        paper: elements.comPapers,
        scissors: elements.comScissors
    };
    choiceElements[computerChose].innerHTML++;
    const comMessage = `The Computer chose ${computerChose}`;
    const userMessage = `You chose ${userChoice}`;
    elements.sendOutput.innerHTML = `${comMessage}<br>${userMessage}`;
    let result = "";
    if (computerChose === userChoice) {
        result = "draw";
    } else if (
        (computerChose === "paper" && userChoice === "rock") ||
        (computerChose === "rock" && userChoice === "scissors") ||
        (computerChose === "scissors" && userChoice === "paper")
    ) {
        result = "loss";
    } else {
        result = "win";
    }
    rpsStats(result);
    const gameResult = pastTense[result];
    elements.sendOutput.innerHTML += `<br>You ${gameResult}`;
};
function generateSecureRandomIndex(max) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % max;
}
function rpsStats(result) {
    const totalWinsElement = document.getElementById("totalWins");
    const totalLossesElement = document.getElementById("totalLosses");
    const totalDrawsElement = document.getElementById("totalDraws");
    const wlrElement = document.getElementById("wlr");
    const comRocksElement = document.getElementById("comRocks");
    const comPapersElement = document.getElementById("comPapers");
    const comScissorsElement = document.getElementById("comScissors");
    let totalWins = parseInt(totalWinsElement.innerHTML);
    let totalLosses = parseInt(totalLossesElement.innerHTML);
    let totalDraws = parseInt(totalDrawsElement.innerHTML);
    if (result === "win") {
        totalWins++
        console.log(totalWins)
    }
    if (result === "loss") {
        totalLosses++
    }
    if (result === "draw") {
        totalDraws++
    };
    totalWinsElement.innerHTML = totalWins;
    totalLossesElement.innerHTML = totalLosses;
    totalDrawsElement.innerHTML = totalDraws;
    let wlRatio = 0;
    if (totalLosses > 0) {
        wlRatio = totalWins / totalLosses;
    }
    const roundedWLRatio = parseFloat(wlRatio).toFixed(2)
    wlrElement.innerHTML = roundedWLRatio;
    const comRocks = parseInt(comRocksElement.innerHTML);
    const comPapers = parseInt(comPapersElement.innerHTML);
    const comScissors = parseInt(comScissorsElement.innerHTML);
    if (navigator.cookieEnabled) {
        setCookie("wins", totalWins, 1);
        console.log("setting wins...")
        setCookie("losses", totalLosses, 1);
        console.log("setting losses...")
        setCookie("draws", totalDraws, 1);
        console.log("setting draws...")
        setCookie("wlr", roundedWLRatio, 1);
        setCookie("comRocks", comRocks, 1);
        setCookie("comPapers", comPapers, 1);
        setCookie("comScissors", comScissors, 1);
    }
    else {
        alert("YOU DO NOT HAVE COOKIES ENABLED! SCORES WON'T BE SAVED!")
    };
};

function setCookie(name, value, daysToLive) {
    const expirationDate = new Date(Date.now() + daysToLive * 24 * 60 * 1000).toUTCString();
    //console.log(daysToLive, name, value)
    document.cookie = `${name}=${value}; expires=${expirationDate}`;
    //console.log(document.cookie)
};
function deleteCookie(name) {
    setCookie(name, null, null);
};
function getCookie(name) {
    const cDecoded = decodeURIComponent(document.cookie)
    const cArray = cDecoded.split("; ");
    const cookie = cArray.find(cookie => cookie.startsWith(`${name}=`))
    if (cookie) {
        const [, cookieValue] = cookie.split("=")
        return Number(cookieValue);
    }
    return null;
};
function intializeStats() {
    const wins = getCookie("wins");
    const losses = getCookie("losses");
    const draws = getCookie("draws");
    let wlr = getCookie("wlr");
    let comRocks = getCookie("comRocks");
    let comPapers = getCookie("comPapers");
    let comScissors = getCookie("comScissors");
    //console.log(getCookie("wins"));
    if (isNaN(wins)) {
        document.getElementById("totalWins").innerHTML = 0;
    }
    else {
        document.getElementById("totalWins").innerHTML = wins;
    }
    if (isNaN(losses)) {
        document.getElementById("totalLosses").innerHTML = 0;
    }
    else {
        document.getElementById("totalLosses").innerHTML = losses;
    }
    if (isNaN(draws)) {
        document.getElementById("totalDraws").innerHTML = 0;
    }
    else {
        document.getElementById("totalDraws").innerHTML = draws;
    }
    if (wlr !== null && !isNaN(wlr)) {
        wlr = parseFloat(wlr).toFixed(2);
    } else {
        wlr = "N/A";
    }
    if (!isNaN(comRocks)) {
        document.getElementById("comRocks").innerHTML = comRocks;
    }
    if (!isNaN(comPapers)) {
        document.getElementById("comPapers").innerHTML = comPapers;
    }
    if (!isNaN(comScissors)) {
        document.getElementById("comScissors").innerHTML = comScissors;
    }
    document.getElementById("wlr").innerHTML = wlr;
};
function selectOption(option) {
    const allbuttons = document.querySelectorAll(`input[type="button"]`)
    allbuttons.forEach((button) => button.classList.remove('selected'))
    const clickedButton = document.querySelector(`input[type="button"][value="${option}"]`)
    clickedButton.classList.add('selected')
};
//Automatic Chess.com rating updater
function setBestRating() {
    const req = new XMLHttpRequest();
    req.onload = function () {
        console.log("Success!")
        const data = JSON.parse(this.responseText)
        console.log(data.chess_blitz.best.rating)
        document.getElementById("bestBlitz").innerHTML = data.chess_blitz.best.rating
        document.getElementById("bestRapid").innerHTML = data.chess_rapid.best.rating
    }
    req.onerror = function () {
        console.log("Error!")
        console.log(this)
    }
    req.open("GET", "https://api.chess.com/pub/player/bruffin/stats");
    req.send();

};
