// 1. onmouseover & onmouseout (Hover effects on the title)
function highlightTitle() {
  document.getElementById("heading").style.color = "red";
}

function resetTitle() {
  // Keeps text readable in both light and dark mode
  if (document.body.style.backgroundColor === "black") {
    document.getElementById("heading").style.color = "white";
  } else {
    document.getElementById("heading").style.color = "black";
  }
}

// 2. ondblclick (Double-click to unlock the secret sale)
function unlockSale() {
  let box = document.getElementById("promoBox");
  box.style.color = "red";
  box.style.backgroundColor = "yellow";
  box.style.border = "2px solid orange";
  box.innerText = "SALE SALE SALE! 50% OFF EVERYTHING!";
}

// 3. onclick + prompt + alert (Personalized greeting)
function greetUser() {
  let userName = prompt("What is your name?");
  if (userName) {
    alert("Welcome to the VIP Club, " + userName + "!");
  }
}

// 4. onclick (1 button for 2 things: Dark / Light Mode toggle)
function toggleTheme() {
  let btn = document.getElementById("themeBtn");
  let heading = document.getElementById("heading");

  if (document.body.style.backgroundColor === "black") {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    heading.style.color = "black";
    btn.innerText = "Switch to Dark Mode";
  } else {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
    heading.style.color = "white";
    btn.innerText = "Switch to Light Mode";
  }
}
