// script.js - simple JavaScript for all pages

// If a picture file is missing, use the backup picture instead
function useBackup(img, list) {
    if (typeof list == "string") { list = [list]; }
    var next = list.shift();      // take the next picture to try
    if (!next) { img.onerror = null; return; }
    img.src = next;
    img.onerror = function () { useBackup(img, list); };
}

// Show or hide the extra information box under a card
function toggleMore(id, button) {
    var box = document.getElementById(id);

    if (box.style.display == "block") {
        box.style.display = "none";
        button.innerHTML = "Read more";
    } else {
        box.style.display = "block";
        button.innerHTML = "Show less";
    }
}

// Quiz on the safety page
function checkAnswer(choice) {
    var message = document.getElementById("quizresult");

    if (choice == "no") {
        message.innerHTML = "Correct! A bank never asks for your OTP or PIN.";
        message.style.color = "green";
    } else {
        message.innerHTML = "Wrong. Never share your OTP or PIN with anyone.";
        message.style.color = "red";
    }
}
