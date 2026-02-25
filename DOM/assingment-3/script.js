// Select buttons and text area
var happyBtn = document.getElementById('happy');
var sadBtn = document.getElementById('sad');
var angryBtn = document.getElementById('angry');
var result = document.getElementById('reaction-text');

// Happy button  logic
happyBtn.addEventListener('click', function() {
    result.innerText = "Glad you're having a great day! 😊";
    document.body.style.backgroundColor = "#fff9c4"; // Light yellow
});

// Sad button  logic
sadBtn.addEventListener('click', function() {
    result.innerText = "Keep your head up, things will get better. 😢";
    document.body.style.backgroundColor = "#bbdefb"; // Light blue
});

// Angry button  logic
angryBtn.addEventListener('click', function() {
    result.innerText = "Take a deep breath and stay calm. 😡";
    document.body.style.backgroundColor = "#ffcdd2"; // Light red
});