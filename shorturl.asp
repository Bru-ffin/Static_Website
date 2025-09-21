<!doctype html>
<html lang="en">

<head>
    <script type="text/javascript" src="bruffinWebFunctions.js"></script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="Samir's Website" content="Various Pieces of Information About Samir">
    <title>Link Shortener</title>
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
    <div class="bruffinInfo container-fluid">
        <br>
        <span id="shortURL"></span>
        <form id="getShortURL" method="POST" onsubmit="setShortURL()">
            <label for="link">Shorten URL</label><br>
            <input name="link" type="text" id="link" value="">
            <button type="submit">Shorten</button>
        </form>
        <form id="findShortURL" method="POST" onsubmit="getURLStats()">
            <label for="findLink">Short URL Stats</label><br>
            <input name="findLink" type="text" id="findLink" value="">
            <button type="submit">Submit</button>
        </form>
        <table>
            <thead>
                <tr>
                    <th>Full URL</th>
                    <th>Short URL</th>
                    <th>Clicks</th>
                </tr>
            </thead>
            <tbody>
                <td id="fullURL">https://youtube.com</td>
                <td id="shortId">123456</td>
                <td id="clicks">10</td>
            </tbody>
        </table>
    </div>
    <script>
        const form = document.getElementById('getShortURL');
        form.addEventListener('submit', (event) => {
        event.preventDefault(); //   
        })
        const form2 = document.getElementById('findShortURL');
        form2.addEventListener('submit', (event) => {
        event.preventDefault(); //   
        })
    </script>
</body>

</html>