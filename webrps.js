//ROCK, PAPER, SCISSORS CODE (HANDLE WITH CAUTION!)
const div = document.createElement("div");
const button = document.createElement("button");
const span = document.createElement("span")
document.addEventListener('DOMContentLoaded', function () {
    intializeStats();
    if (!navigator.cookieEnabled) {
        div.classList.add("alert", "alert-danger", "alert-dissmissible", "fade", "show");
        div.setAttribute("role", "alert")
        div.innerHTML = "You Don't Have Cookies Enabled! Your Scores Won't Be Saved!"
        button.setAttribute("aria-label", "Close")
        button.classList.add("btn-close")
        button.setAttribute("data-bs-dismiss", "alert")
        span.setAttribute("aria-hidden", "true")
        button.appendChild(span)
        div.appendChild(button)
        document.body.appendChild(div)
    }
    const rockButton = document.getElementById('rock');
    const paperButton = document.getElementById('paper');
    const scissorsButton = document.getElementById('scissors');
    rockButton.addEventListener('click', function () {
        rps('rock');
    });

    paperButton.addEventListener('click', function () {
        rps('paper');
    });

    scissorsButton.addEventListener('click', function () {
        rps('scissors');
    });
});
function rps(userChoice) {
    let pastTense = {
        win: "won",
        loss: "lost",
        draw: "drew"
    };
    let comRocks = document.getElementById("comRocks").innerHTML
    let comPapers = document.getElementById("comPapers").innerHTML
    let comScissors = document.getElementById("comScissors").innerHTML
    let gameResult = ""
    let gameChoices = ["rock", "paper", "scissors"]
    computerChose = gameChoices[Math.floor(Math.random() * gameChoices.length)]
    switch (computerChose) {
        case "rock":
            comRocks++;
            document.getElementById("comRocks").innerHTML = comRocks;
            break;
        case "paper":
            comPapers++;
            document.getElementById("comPapers").innerHTML = comPapers;
            break;
        case "scissors":
            comScissors++;
            document.getElementById("comScissors").innerHTML = comScissors;
            break;
    }
    sendOutput = document.getElementById("output")
    const comMessage = `The Computer chose ${computerChose}`
    const userMessage = `You chose ${userChoice}`
    sendOutput.innerHTML = comMessage
    sendOutput.innerHTML += `<br>${userMessage}`
    let result = ""
    if (computerChose === userChoice) {
        result = "draw"
    }
    else if (
        (computerChose === "paper" && userChoice === "rock") ||
        (computerChose === "rock" && userChoice === "scissors") ||
        (computerChose === "scissors" && userChoice === "paper")
    ) {
        result = "loss";
    }
    else {
        result = "win";
    };
    rpsStats(result)
    gameResult = pastTense[result]
    sendOutput.innerHTML += `<br>You ${gameResult}`;
};
function rpsStats(result) {
    let totalWins = document.getElementById("totalWins").innerHTML
    let totalLosses = document.getElementById("totalLosses").innerHTML
    let totalDraws = document.getElementById("totalDraws").innerHTML
    let wlRatio = document.getElementById("wlr").innerHTML
    if (result === "win") {
        totalWins++
    }
    if (result === "loss") {
        totalLosses++
    }
    else {
        totalDraws++
    };
    document.getElementById("totalWins").innerHTML = totalWins
    document.getElementById("totalLosses").innerHTML = totalLosses
    document.getElementById("totalDraws").innerHTML = totalDraws
    if (totalLosses == 0) {
        document.getElementById("wlr").innerHTML = "N/A"
    }
    else {
        wlRatio = (totalWins / totalLosses)
        let wlr = Math.round((wlRatio + Number.EPSILON) * 100) / 100
        document.getElementById("wlr").innerHTML = wlr
        //onsole.log(`UPDATING WLR HTML span to ${wlr}`)
    }
    if (navigator.cookieEnabled) {
        setCookie("wins", totalWins, 1);
        setCookie("losses", totalLosses, 1);
        setCookie("draws", totalDraws, 1);
        wlr = Math.round((wlRatio + Number.EPSILON) * 100) / 100
        if (wlr < 1) {
            document.getElementById("wlr").style.color = ""
        }
        setCookie("wlr", wlr, 1);
    }
};
function setCookie(name, value, daysToLive) {
    const date = new Date();
    date.setTime(date.getTime() + (daysToLive * 24 * 60 * 1000))
    let expires = "expires=" + date.toUTCString();
    document.cookie = `${name}=${value}; ${expires}`
    //console.log(`Setting cookie ${name} to ${value}`)
};
function deleteCookie(name) {
    setCookie(name, null, null);
};
function getCookie(name) {
    const cDecoded = decodeURIComponent(document.cookie)
    const cArray = cDecoded.split("; ");
    for (let i = 0; i < cArray.length; i++) {
        const cookie = cArray[i]
        const [cookieName, cookieValue] = cookie.split("=")
        if (cookieName == name) {
            //console.log(cookieValue)
            return Number(cookieValue)
        }
    };
    return null;
};
function intializeStats() {
    wins = getCookie("wins");
    document.getElementById("totalWins").innerHTML = wins;
    losses = getCookie("losses");
    document.getElementById("totalLosses").innerHTML = losses;
    draws = getCookie("draws");
    document.getElementById("totalDraws").innerHTML = draws;
    wlr = getCookie("wlr");
    if (wlr !== null) {
        wlr = Math.round((wlr + Number.EPSILON) * 100) / 100;
    }
    else {
        wlr = "N/A"
    }
    document.getElementById("wlr").innerHTML = wlr;
    //(`Got wlr value here ${wlr} from cookie`)
    document.getElementById("wlr").innerHTML = wlr;
    //console.log(wlr)
};