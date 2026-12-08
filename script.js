
// Get HTML elements
const form = document.getElementById("transactionForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");
const transactionList = document.getElementById("transactionList");
const errorMessage = document.getElementById("errorMessage");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions") || "[]"
);

// Add transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredDescription = description.value.trim();
    const enteredAmount = Number(amount.value);
    const enteredDate = date.value;

    // Validate input
    if (
        enteredDescription === "" ||
        !Number.isFinite(enteredAmount) ||
        enteredAmount <= 0 ||
        enteredDate === ""
    ) {
        errorMessage.textContent = "Please enter valid details!";
        return;
    }

    errorMessage.textContent = "";

    // Create transaction object
    const transaction = {
        id: Date.now(),
        description: enteredDescription,
        amount: enteredAmount,
        type: type.value,
        category: category.value,
        date: enteredDate
    };

    // Add transaction to array
    transactions.push(transaction);

    // Save data
    saveData();

    // Update display
    displayTransactions();

    // Clear form
    form.reset();
});

// Save data in localStorage
function saveData() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Display transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            '<p class="empty">No transactions yet. Add your first transaction!</p>';

        updateSummary();
        return;
    }

    transactions.forEach(function(item) {

        const div = document.createElement("div");
        div.className = "transaction-item " + item.type;

        const details = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = item.description;

        const info = document.createElement("p");
        info.textContent =
            item.category + " | " + item.date;

        details.appendChild(title);
        details.appendChild(info);

        const value = document.createElement("strong");
        value.className = "amount " + item.type;

        const sign = item.type === "income" ? "+" : "-";
        value.textContent =
            sign + "₹" + item.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(item.id);
        });

        div.appendChild(details);
        div.appendChild(value);
        div.appendChild(deleteButton);

        transactionList.appendChild(div);
    });

    updateSummary();
}

// Update income, expense and balance
function updateSummary() {

    const totalIncome = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const totalExpense = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const balance = totalIncome - totalExpense;

    document.getElementById("totalIncome").textContent =
        "₹" + totalIncome.toFixed(2);

    document.getElementById("totalExpense").textContent =
        "₹" + totalExpense.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);
}

// Delete transaction
function deleteTransaction(id) {

    transactions = transactions.filter(
        item => item.id !== id
    );

    saveData();
    displayTransactions();
}

// Show saved transactions when page opens
displayTransactions();
