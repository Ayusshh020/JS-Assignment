// select button
const buttons = document.querySelectorAll('.favorite-icon');

buttons.forEach(button => {
    button.addEventListener('click', function() {
        // 'filled' class toggle (add/remove)
        this.classList.toggle('filled');

        // Heart symbol change  based on class
        if (this.classList.contains('filled')) {
            this.innerHTML = '&#10084;'; // filled heart
        } else {
            this.innerHTML = '&#9825;'; // empty heart
        }
    });
});