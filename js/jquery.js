$(document).ready(function () {
    $("#mybtn1").click(function () {
        $(".myp2").toggle(2000, function () {
            var x = $("#mybtn1").text();
            if (x == "Show more") {
                $("#mybtn1").text("Show less");
            }
            else {
                $("#mybtn1").text("Show more");
            }
        });
    });
    $("#mbtn").click(function () {
        $(".mybp4").toggle(2000, function () {
            var x = $("#mbtn").text();
            if (x == "Show more") {
                $("#mbtn").text("Show less");
            }
            else {
                $("#mbtn").text("Show more");
            }
        });
    });

    $("#mbtn1").click(function () {
        $(".mybp5").toggle(2000, function () {
            var x = $("#mbtn1").text();
            if (x == "Show more") {
                $("#mbtn1").text("Show less");
            }
            else {
                $("#mbtn1").text("Show more");
            }
        });
    });
    $("#mbtn2").click(function () {
        $(".mybp6").toggle(2000, function () {
            var x = $("#mbtn2").text();
            if (x == "Show more") {
                $("#mbtn2").text("Show less");
            }
            else {
                $("#mbtn2").text("Show more");
            }
        });
    });
    $("#myp12").click(function () {
        $(".myp11").toggle(2000, function () {
            var x = $("#myp12").text();
            if (x == "SHOW MORE") {
                $("#myp12").text("SHOW LESS");
            }
            else {
                $("#myp12").text("SHOW MORE");
            }
        });
    });
    $("#myp15").click(function () {
        $(".myp14").toggle(2000, function () {
            var x = $("#myp15").text();
            if (x == "SHOW MORE") {
                $("#myp15").text("SHOW LESS");
            }
            else {
                $("#myp15").text("SHOW MORE");
            }
        });
    });
    $("#myp18").click(function () {
        $(".myp17").toggle(2000, function () {
            var x = $("#myp18").text();
            if (x == "SHOW MORE") {
                $("#myp18").text("SHOW LESS");
            }
            else {
                $("#myp18").text("SHOW MORE");
            }
        });
    });
});
