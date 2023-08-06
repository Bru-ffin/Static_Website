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
        totalDraws++
        document.getElementById("totalDraws").innerHTML = totalDraws
        wdlRatio = (totalWins + (totalDraws * 0.5)) / totalLosses
        document.getElementById("wdlr").innerHTML = Math.round(wdlRatio)
        console.log(wdlRatio)
    } else if (
        (computerChose === "paper" && userChoice === "rock") ||
        (computerChose === "rock" && userChoice === "scissors") ||
        (computerChose === "scissors" && userChoice === "paper")
    ) {
        result = "loss";
        totalLosses++
        wdlRatio
        document.getElementById("totalLosses").innerHTML = totalLosses
    } else {
        result = "win";
        totalWins++
        document.getElementById("totalWins").innerHTML = totalWins
    }
    rpsStats(result)
    console.log(totalWins)
    sendOutput.innerHTML += `<br>The result was a: ${result}`
};
function rpsStats(result) {

    if (result === "win") {
        console.log(totalWins)
    }
    if (result === "loss") {
        console.log(totalLosses)
    }
    else {
        console.log(totalDraws)
    }
}
function selectOption(option) {
    const allbuttons = document.querySelectorAll(`input[type="button"]`)
    allbuttons.forEach((button) => button.classList.remove('selected'))
    const clickedButton = document.querySelector(`input[type="button"][value="${option}"]`)
    clickedButton.classList.add('selected')
};