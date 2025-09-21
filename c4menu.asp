<!DOCTYPE html>
<html>
    <head>
        <script type="text/javascript" src="bruffinWebFunctions.js"></script>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="Samir's Website" content="Various Pieces of Information About Samir">
        <title>C4 Menu</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.1/dist/css/bootstrap.min.css" rel="stylesheet"
            integrity="sha384-4bw+/aepP/YC94hEpVNVgiZdgIC5+VKNBQNGCHeKRQN+PtmoHDEXuppvnDJzQIu9" crossorigin="anonymous">
        <link rel="stylesheet" type="text/css" rel="noopener" target="_blank" href="style.css">
    </head>
    <body>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.1/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-HwwvtgBNo3bZJJLYd8oVXjrBZt8cqVSpeBNS5n7C8IVInixGAoxmnlMuBnhbgrkm"
        crossorigin="anonymous"></script>  
    <div id="navigation">
        <!--#include virtual="navbar.html"-->
    </div>
    <p>Welcome! What version of Connect Four would you like to play?</p>
    <a id ="single" type="button" class="btn btn-primary btn-lg">Single player</a>
    <a href="c4.asp" id="localmulti" type="button" class="btn btn-primary btn-lg">Local-Two Player</a>
    <a href="c4multiplayer.asp" type="onlinemulti" class="btn btn-primary btn-lg">Online-Two Player</a>
    <a href="https://bruffin.net:4430/public/c4.html" class="showinwindow">click me</a>
    </body>
</html>