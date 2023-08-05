$(document).ready(function () {
    $("#hidden").hover(function () {
        $(this).css("color", "black");
    },
        function () {
            $(this).hide();
        });
    $("button").click(function () {
        alert("I have been found! Self destructing in 3, 2, 1...");
    })
});
