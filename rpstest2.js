function rps(userChoice) {
    let gameChoices = ["rock", "paper", "scissors"]
    computerChose = gameChoices[Math.floor(Math.random() * gameChoices.length)]
    console.log(computerChose)
    sendOutput = document.getElementById("output")
    const comMessage = `The Computer chose: ${computerChose}`
    sendOutput.innerHTML = comMessage
    console.log(comMessage)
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
    sendOutput.innerHTML += `<br>The result was a: ${result}`;
};
function rpsStats(result) {
    let totalWins = document.getElementById("totalWins").innerHTML
    let totalLosses = document.getElementById("totalLosses").innerHTML
    let totalDraws = document.getElementById("totalDraws").innerHTML
    let wdlRatio = document.getElementById("wdlr").innerHTML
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
        document.getElementById("wdlr").innerHTML = "N/A"
    }
    else {
        wdlRatio = (totalWins + (totalDraws / 2)) / totalLosses
        console.log(wdlRatio)
        document.getElementById("wdlr").innerHTML = Math.round((wdlRatio + Number.EPSILON) * 100) / 100
    }
}
function selectOption(option) {
    const allbuttons = document.querySelectorAll(`input[type="button"]`)
    allbuttons.forEach((button) => button.classList.remove('selected'))
    const clickedButton = document.querySelector(`input[type="button"][value="${option}"]`)
    clickedButton.classList.add('selected')
};