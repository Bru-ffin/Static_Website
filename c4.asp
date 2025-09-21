<!doctype html>
<html lang="en">

<head>
    <script type="text/javascript" src="bruffinWebFunctions.js"></script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="Samir's Website" content="Various Pieces of Information About Samir">
    <title>Connect Four</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.1/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-4bw+/aepP/YC94hEpVNVgiZdgIC5+VKNBQNGCHeKRQN+PtmoHDEXuppvnDJzQIu9" crossorigin="anonymous">
    <link rel="stylesheet" type="text/css" rel="noopener" target="_blank" href="style.css">
    <link rel="stylesheet" type="text/css" rel="noopener" target="_blank" href="c4.css">
</head>

<body>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.1/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-HwwvtgBNo3bZJJLYd8oVXjrBZt8cqVSpeBNS5n7C8IVInixGAoxmnlMuBnhbgrkm"
        crossorigin="anonymous"></script>
        <div id="navigation">
            <!--#include virtual="navbar.html"-->
        </div>
    <div class="board-indic"></div>
    <div class="board-holder">
        <div class="board" id="board">
        </div>
    </div>
    </div>
    <div class="scoreboard">
        <label>Scoreboard</label>
        <p>Red Wins: <span class="text-danger" id="redWins">0</span><br>
            Yellow Wins: <span class="text-warning" id="yellowWins">0</span><br>
            Draws: <span class="text-primary" id="draws">0</span><br>
        </p>
    </div>
    <div class="status" id="status">
        <div data-status-text> </div>
        <button id="restartButton" class="btn btn-outline-danger">Restart</button>
        <button id="okayButton" class="btn btn-outline-success">Okay</button>
        <script src="c4.js"></script>
</body>

</html>