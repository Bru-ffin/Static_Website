<!doctype html>
<html lang="en">

<head>
    <script type="text/javascript" src="bruffinWebFunctions.js"></script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="Samir's Website" content="Various Pieces of Information About Samir">
    <title>Home</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.1/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-4bw+/aepP/YC94hEpVNVgiZdgIC5+VKNBQNGCHeKRQN+PtmoHDEXuppvnDJzQIu9" crossorigin="anonymous">
    <link rel="stylesheet" type="text/css" rel="noopener" target="_blank" href="style.css">
</head>

<body>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.1/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-HwwvtgBNo3bZJJLYd8oVXjrBZt8cqVSpeBNS5n7C8IVInixGAoxmnlMuBnhbgrkm"
        crossorigin="anonymous"></script>
    <nav id="navbar" class="navbar navbar-expand-lg bg-dark" data-bs-theme="">
        <div class="container-fluid">
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false"
                aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <button id="themeButton" class="btn btn-outline-light" onclick="themeMode()"><span
                                id="themeMode">Light</span>
                            Mode
                        </button>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                            aria-expanded="false">
                            Games
                        </a>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="hangman.html">Hangman</a></li>
                            <li><a class="dropdown-item" href="rps.html">Rock, Paper, Scissors</a></li>
                            <li><a class="dropdown-item" href="tictactoe.html">Tic-Tac-Toe</a></li>
                            <li><a class="dropdown-item" href="c4.html">Connect Four</a></li>
                            <li>
                                <hr class="dropdown-divider">
                            </li>
                            <li><a class="dropdown-item" href="secret.html">N/A</a></li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Funny Videos</a>
                    </li>
                </ul>
                <form class="d-flex" role="search">
                    <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search">
                    <button class="btn btn-outline-success" type="submit">Search</button>
                </form>
            </div>
        </div>
    </nav>
    <div class="bruffinInfo container-fluid">
        &#9823 <br>Peak Blitz: <span id="bestBlitz"></span><br>Peak Rapid: <span id="bestRapid"></span>
        <script>
            setBestRating();
        </script>
        </a><br>
        <a href="https://www.chess.com/member/bruffin" target="_blank">
            My Chess Profile
        </a>
        <br>
        <a href="https://www.soundcloud.com/bruffin-576643576" target="_blank">
            &#9729
        </a>
        <br>
        &#127929
        &#127936
        &#127928
        <br>
        <a href="https://bruffin.net/bruffin-school-essay.html" target="_blank">School Essay</a>
    </div>
</body>

</html>