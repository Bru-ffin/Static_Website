//dark mode button
function themeMode() {
    const themeMode = document.getElementById("themeMode").innerHTML;
    const navBar = document.getElementById("navbar");
    const element = document.body;
    const themeButton = document.getElementById("themeButton");
    const navLinks = document.getElementsByClassName("nav-link");
    const darkNavLink = "nav-link dark-nav-link";
    //setting theme to light mode
    if (themeMode === "Light") {
        document.getElementById("themeMode").innerHTML = "Dark";
        element.classList.add("light-mode");
        navBar.classList.remove("bg-dark");
        navBar.classList.add("bg-light");
        themeButton.classList.replace("btn-outline-light", "btn-outline-dark");
        for (let i = 0; i < navLinks.length; i++) {
            navLinks[i].className = darkNavLink;
        }
    }
    //setting theme to dark mode
    else {
        document.getElementById("themeMode").innerHTML = "Light";
        element.classList.remove("light-mode");
        navBar.classList.remove("bg-light");
        navBar.classList.add("bg-dark");
        themeButton.classList.replace("btn-outline-dark", "btn-outline-light");
        for (let i = 0; i < navLinks.length; i++) {
            navLinks[i].className = "nav-link";
        }
    }
};
//toggleDarkness.onclick = darkMode;
//age automation for my "About Me" page 
function setAge() {
    const dob = new Date("12/16/2008");
    const today = new Date();
    var dif = (today - dob);
    var years = Math.floor(dif / 31536000000);
    document.getElementById("Age").innerHTML = years;
};
//automatically changing Oreo's age
function oreoAge() {
    const dob = new Date("6/12/2020");
    const today = new Date();
    var dif = (today - dob);
    var dogyears = Math.floor(dif / 31536000000);
    document.getElementById("Dog-age").innerHTML = dogyears;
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
        // console.log(data.chess_blitz.best.rating)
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
