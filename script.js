let x = 0;
let x2 = -1;
let left = 100;
let bottom = 250;
let leftArrow = false;
let rightArrow = false;
let topArrow = false;
let bottomArrow = false;
let leftArrow2 = false;
let rightArrow2 = false;
let topArrow2 = false;
let bottomArrow2 = false;

document.onkeydown = checkKey;
document.onkeyup = uncheckKey;

function checkKey(e) {
    if (e.keyCode === 38) { topArrow = true; }
    else if (e.keyCode === 40) { bottomArrow = true; }
    else if (e.keyCode === 37) { leftArrow = true; }
    else if (e.keyCode === 39) { rightArrow = true; }

    if (e.ctrlKey) {
        if (e.keyCode === 38) { topArrow2 = true; }
        else if (e.keyCode === 40) { bottomArrow2 = true; }
        else if (e.keyCode === 37) { leftArrow2 = true; }
        else if (e.keyCode === 39) { rightArrow2 = true; }
    }

    console.log(leftArrow, rightArrow, topArrow, bottomArrow);
    console.log(leftArrow2, rightArrow2, topArrow2, bottomArrow2);
}

function uncheckKey(e) {
    // Normale Pfeile zurücksetzen
    if (e.keyCode === 38) { topArrow = false; topArrow2 = false; }
    else if (e.keyCode === 40) { bottomArrow = false; bottomArrow2 = false; }
    else if (e.keyCode === 37) { leftArrow = false; leftArrow2 = false; }
    else if (e.keyCode === 39) { rightArrow = false; rightArrow2 = false; }
}

setInterval(updateGame, 150);

function updateGame() {
    // Sichtbarkeit steuern
    if (topArrow2 || bottomArrow2 || leftArrow2 || rightArrow2) {
        Ritter1.style.visibility = "hidden";
        Ritter2.style.visibility = "visible";
    } else {
        Ritter1.style.visibility = "visible";
        Ritter2.style.visibility = "hidden";
    }

    // Normale Bewegung
    if (topArrow) { bottom += 20; }
    if (bottomArrow) { bottom -= 20; }
    if (leftArrow) { left -= 20; }
    if (rightArrow) { left += 20; }

    // STRG + Pfeile Bewegung (Sprint)
    if (topArrow2) { bottom += 60; }
    if (bottomArrow2) { bottom -= 60; }
    if (leftArrow2) { left -= 60; }
    if (rightArrow2) { left += 60; }

    if (topArrow || bottomArrow || leftArrow || rightArrow) { moveCharacter(); }
    if (topArrow2 || bottomArrow2 || leftArrow2 || rightArrow2) { moveCharacter(); }

    Ritter1.style.bottom = `${bottom}px`;
    Ritter1.style.left = `${left}px`;
    Ritter2.style.bottom = `${bottom}px`;
    Ritter2.style.left = `${left}px`;
}

function moveCharacter() {
    Ritter1.style.objectPosition = `-${x * 400}px`;
    x++;
    if (x == 8) { x = 0; }

    Ritter2.style.objectPosition = `-${x2 * 400}px`;
    x2++;
    if (x2 == 7) { x2 = 0; }
}