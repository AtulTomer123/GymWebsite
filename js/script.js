var jname, jfull, jemail, jmail, jphone, jnum, jsub, jssub, jmes, jmess;

function myformvalidation() {

    jname = document.getElementById('mytext');
    jfull = document.getElementById('for');
    jemail = document.getElementById('mytext1');
    jmail = document.getElementById('for1');
    jphone = document.getElementById('mytext2');
    jnum = document.getElementById('for2');
    jsub = document.getElementById('mytext3');
    jssub = document.getElementById('for3');
    jmes = document.getElementById('mytext4');
    jmess = document.getElementById('for4');
    if (jname.value == "") {
        jfull.innerHTML = "full name is required";
    }

    jname.addEventListener("click", () => {
        jfull.innerHTML = "";
    });

    if (jemail.value == "") {
        jmail.innerHTML = "email is required";
    }

    jemail.addEventListener("click", () => {
        jmail.innerHTML = "";
    });
    if (jphone.value == "") {
        jnum.innerHTML = "phone number is required";
    }
    jphone.addEventListener("click", () => {
        jnum.innerHTML = "";
    });
    if (jsub.value == "") {
        jssub.innerHTML = "password is required";
    }
    jsub.addEventListener("click", () => {
        jssub.innerHTML = "";
    });
    jsub.addEventListener("input", () => {
        var a = jsub.value;
        if (a.length < 8) {
            jssub.innerHTML = "minimum 8 char";
        }
    });

    if (jmes.value == "") {
        jmess.innerHTML = "message is required";
    }
    jmes.addEventListener("click", () => {
        jmess.innerHTML = "";
    });
}
function abc111() {
    if (jname.value == "") {
        jfull.innerHTML = "name is required";
    }
    if (jemail.value == "") {
        jemail.innerHTML = "email is required";
    }
    if (jphone.value == "") {
        jphone.innerHTML = "phone number is required";
    }
    if (jsub.value == "") {
        jsub.innerHTML = "password is required";
    }
    if (jmes.value == "") {
        jmes.innerHTML = "message is required";
    }
    else {
        alert("you successful registered")
    }
}




var button = document.getElementsByClassName('back');
var nav = document.getElementsByClassName("navbar");

button[0].addEventListener('click', () => {
    const usercolor = prompt("Enter a color : ");

    for (let i = 0; i < nav.length; i++) {
        nav[i].style.backgroundColor = usercolor;
    }

});


var fir = document.getElementsByClassName('mysch');
var sec = document.getElementsByClassName('author1');


sec[0].addEventListener('click', () => {
    fir[0].setAttribute('src', "images/author-1 (1).jpg");
})
sec[1].addEventListener('click', () => {
    fir[0].setAttribute('src', "images/author-1.jpg");
})
sec[2].addEventListener('click', () => {
    fir[0].setAttribute('src', "images/author-3.jpg");
})
sec[3].addEventListener('click', () => {
    fir[0].setAttribute('src', "images/author-4.jpg");
})
sec[4].addEventListener('click', () => {
    fir[0].setAttribute('src', "images/author-5.jpg");
})
sec[5].addEventListener('click', () => {
    fir[0].setAttribute('src', "images/author-6.jpg");
})


myformvalidation();
var obj = document.getElementsByClassName('jsp1');
var text1 = new String("THIS IS A BEST GYM FOR EXERCISE ONCE TRY");
var jour = document.getElementsByClassName("myp3");
var text2 = new String("Start your Journey with our exciting offers");


jour[0].innerHTML = text2;
obj[0].innerHTML = text1;
var a = 0;
var b = 0;
function abc() {


    obj[0].innerHTML += text1[a];
    obj[1].innerHTML += text1[a];
    obj[2].innerHTML += text1[a];
    jour[0].innerHTML += text2[b];
    a++;
    b++;
    if (a == text1.length) {
        a = 0;
        obj[0].innerHTML = "";
        obj[1].innerHTML = "";
        obj[2].innerHTML = "";
    }
    if (b == text2.length) {
        b = 0;
        jour[0].innerHTML = "";
    }

}
setInterval("abc()", 150);













