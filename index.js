let transactions = [];
let currentFilter = "All";
let idCounter = 1;

function addTransaction() {
  const amountInput = document.getElementById("amount");
  const typeInput = document.getElementById("type");

  const amount = Number(amountInput.value);
  const type = typeInput.value;

  if (!amount || amount <= 0) {
    alert("Please enter a valid amount");
    return;
  }

  const transaction = {
    id: idCounter++,
    amount: amount,
    type: type,
  };

  transactions.push(transaction);

  amountInput.value = "";
  renderTransactions();
}

function setFilter(filter) {
  currentFilter = filter;
  renderTransactions();
}

function renderTransactions() {
  const list = document.getElementById("transactionList");
  list.innerHTML = "";

  let filteredTransactions = transactions;

  if (currentFilter !== "All") {
    filteredTransactions = transactions.filter(
      (tx) => tx.type === currentFilter
    );
  }

  // Sort by amount (Highest to Lowest)
  filteredTransactions
    .sort((a, b) => b.amount - a.amount)
    .forEach((tx) => {
      const li = document.createElement("li");
      li.className = tx.type === "Credit" ? "credit" : "debit";
      li.textContent = `${tx.type}: ₦${tx.amount}`;
      list.appendChild(li);
    });

  updateBalance(filteredTransactions);
}

function updateBalance(list) {
  let balance = 0;

  list.forEach((tx) => {
    if (tx.type === "Credit") {
      balance += tx.amount;
    } else {
      balance -= tx.amount;
    }
  });

  document.getElementById("balance").textContent = balance;
}
