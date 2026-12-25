class BankAccount {
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }
    deposit(amount) {
        if (amount <= 0) {
            return "Enter a valid amount!";
        }
        this.balance += amount;
        return "Deposit successful!";
    }
    withdraw(amount) {
        if (amount <= 0) {
            return "Enter a valid amount!";
        }
        if (amount > this.balance) {
            return "Insufficient balance!";
        }
        this.balance -= amount;
        return "Withdraw successful!";
    }
}
const account1 = new BankAccount("Daniyal Ahmad", 520);
function render() {
    document.getElementById("owner").innerText =
        "Account Owner: " + account1.owner;
    document.getElementById("balance").innerText =
        "Balance: $" + account1.balance.toFixed(2);
}
function deposit() {
    const input = document.getElementById("amount");
    const amount = Number(input.value);
    const message = document.getElementById("message");
    if (input.value.trim() === "") {
        document.getElementById("message").innerText =
            "Please enter an amount!";
            message.style.color = "red";
        return;
    }
    const result = account1.deposit(amount);
    document.getElementById("message").innerText = "Deposit successfully!";
    render();
    input.value = "";
}
function withdraw() {
    const input = document.getElementById("amount");
    const amount = Number(input.value);
    if (input.value.trim() === "") {
        document.getElementById("message").innerText =
            "Please enter an amount!";
        return;
    }
    const result = account1.withdraw(amount);
    document.getElementById("message").innerText = result;
    render();
    input.value = "";
}