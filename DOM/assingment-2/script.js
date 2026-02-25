// Elements ko variables mein store kiya
var box = document.getElementById('mainBox');
var display = document.getElementById('result');

var scaryBtn = document.getElementById('scary-btn');
var funnyBtn = document.getElementById('funny-btn');
var adventureBtn = document.getElementById('adventure-btn');

// Scary Story Logic
scaryBtn.addEventListener('click', function() {
    display.innerText = "In the dark woods, a group of friends found an old cabin. They entered and woke up a ghost that was sleeping for 100 years!";
    box.style.backgroundColor = "#2c3e50"; // Dark Grey
    display.style.color = "white";
    box.style.borderColor = "red";
});

// Funny Story Logic
funnyBtn.addEventListener('click', function() {
    display.innerText = "A penguin walks into a bar. The bartender says, 'Hey, why the long face?' The penguin says, 'I'm not sad, I'm just a bird wearing a tuxedo!'";
    box.style.backgroundColor = "#f1c40f"; // Yellow
    display.style.color = "black";
    box.style.borderColor = "orange";
});

// Adventure Story Logic
adventureBtn.addEventListener('click', function() {
    display.innerText = "An explorer found a hidden golden city in the Amazon jungle. But to get the gold, he had to jump over a river of hot lava!";
    box.style.backgroundColor = "#27ae60"; // Green
    display.style.color = "white";
    box.style.borderColor = "darkgreen";
});