function sendEmail() {

    let email = document.getElementById("userEmail").value;

    if (email == "") {
        alert("Please enter your email!");
    }

    else {
        alert("Email successfully sent!");

    }

}

function redMode() {

    document.body.style.backgroundColor = "#250000";

    document.querySelector("header").style.backgroundColor = "#400000";

    document.querySelector(".hero").style.background = "#600000";

    document.querySelector(".products").style.backgroundColor = "#250000";

    document.querySelector(".about").style.backgroundColor = "#400000";

    document.querySelector(".contact").style.backgroundColor = "#250000";

    document.querySelectorAll(".product").forEach(function(card) {
        card.style.backgroundColor = "#500000";
    });

    document.querySelectorAll(".btn").forEach(function(button) {
        button.style.backgroundColor = "#cc2222";
    });

    alert("WELCOME TO RED MODE.");
}
