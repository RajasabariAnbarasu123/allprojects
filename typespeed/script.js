let speed = 1000;
let click = 1;
let typingTimeout = null;

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("submit-button").addEventListener("click", displayName);
    document.querySelector(".speed").addEventListener("click", decreaseSpeed);
    document.getElementById("increase").addEventListener("click", increaseSpeed);
});

function displayName() {
    const name = document.getElementById("input").value;
    document.getElementById("output").innerText = "";

    clearTimeout(typingTimeout);
    typeEffect(name, speed);
}

function decreaseSpeed() {
    if (speed * click > 500) {
        click--;
    }
    document.getElementById("speed-display").innerText =
        "Speed : " + (speed * click / 1000).toFixed(1) + " sec";
}

function increaseSpeed() {
    if (speed * click < 10000) {
        click++;
    }
    document.getElementById("speed-display").innerText =
        "Speed : " + (speed * click / 1000).toFixed(1) + " sec";
}

function typeEffect(str, speed) {
    let i = 0;

    function type() {
        if (i < str.length) {
            document.getElementById("output").innerText += str.charAt(i);
            i++;
            typingTimeout = setTimeout(type, speed * click);
        }
    }

    type();
}