// Bank logic
class Bank {
    constructor(cash) {
        this.balance = cash;
    }

    // Add money
    deposit(amt) {
        if (amt > 0) {
            this.balance += amt;
            return true;
        }
        return false;
    }

    // Deduct money
    withdraw(amt) {
        if (amt > 0 && amt <= this.balance) {
            this.balance -= amt;
            return true;
        }
        return false;
    }
}

// Create object
const userAccount = new Bank(500);

// UI elements
const balText = document.getElementById("balance");
const amtInput = document.getElementById("amount");
const logList = document.getElementById("log");
const msg = document.getElementById("msg");

// Refresh screen
function updateUI(status, val) {
    balText.innerText = userAccount.balance;
    let item = document.createElement("li");
    item.innerHTML = `<b>${status}:</b> ₹${val}`;
    logList.prepend(item); // Newest on top
    amtInput.value = "";
    msg.innerText = "";
}

// Deposit action
function handleDeposit() {
    let val = parseFloat(amtInput.value);
    if (userAccount.deposit(val)) {
        updateUI("Credited", val);
    } else {
        msg.innerText = "Enter valid amount!";
    }
}

// Withdraw action
function handleWithdraw() {
    let val = parseFloat(amtInput.value);
    if (userAccount.withdraw(val)) {
        updateUI("Debited", val);
    } else {
        msg.innerText = "Insufficient balance!";
    }
}