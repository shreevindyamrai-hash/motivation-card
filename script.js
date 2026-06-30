let quotes = [
    "Believe in yourself and all that you are.",
    "Success comes from consistent effort.",
    "Every day is a new opportunity to grow.",
    "Dream big and work hard.",
    "Your only limit is your mind.",
    "Small steps every day lead to big results.",
    "Never give up on your dreams.",
    "Mistakes are proof that you are trying.",
    "Stay positive and keep moving forward.",
    "Great things take time."
];

let count = 0;
let lastIndex = -1;


// Generate random quote
function generateQuote() {

    let index;

    do {
        index = Math.floor(Math.random() * quotes.length);
    }
    while(index === lastIndex);

    lastIndex = index;

    document.getElementById("quote").innerHTML = quotes[index];


    // Change background color randomly
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);

    document.body.style.backgroundColor =
    `rgb(${r},${g},${b})`;


    // Count quotes generated
    count++;
    document.getElementById("count").innerHTML = count;
}


// Copy quote
function copyQuote() {
    let text = document.getElementById("quote").innerText;

    navigator.clipboard.writeText(text);

    alert("Quote copied!");
}


// Date and Time
function showTime() {
    let now = new Date();

    document.getElementById("datetime")
    .innerHTML = now.toLocaleString();
}

setInterval(showTime, 1000);

showTime();


// Dark and Light Mode
function toggleMode() {
    document.body.classList.toggle("dark");
}