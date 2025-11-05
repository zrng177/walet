const API_URL = "http://localhost/wallet/api.php";
const users = { zrng:"2004", darun:"2004", barez:"2004", halwest:"2004", arya:"2004" };
let currentUser = null;
let transactions = [];

function selectUser(name) {
  currentUser = name;
  document.getElementById("userSelect").style.display = "none";
  document.getElementById("passwordForm").style.display = "block";
  document.getElementById("loginTitle").innerText = `Login as ${name}`;
}

function goBack() {
  document.getElementById("passwordForm").style.display = "none";
  document.getElementById("userSelect").style.display = "block";
  document.getElementById("passwordInput").value = "";
  currentUser = null;
}

function login() {
  const pass = document.getElementById("passwordInput").value;
  if (users[currentUser] === pass) {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainPage").style.display = "block";
    fetchTransactions();
  } else alert("Incorrect password!");
}

function logout() {
  currentUser = null;
  document.getElementById("mainPage").style.display = "none";
  document.getElementById("loginPage").style.display = "block";
  goBack();
}

function fetchTransactions() {
  fetch(API_URL + "?action=list")
  .then(res => res.json())
  .then(data => {
    transactions = data;
    displayTransactions();
  });
}

function addTransaction() {
  const item = document.getElementById("item").value.trim();
  const amount = parseFloat(document.getElementById("amount").value.trim());
  const desc = document.getElementById("desc").value.trim();
  if (!item || isNaN(amount)) { alert("Enter item and amount."); return; }

  fetch(`${API_URL}?action=add&user=${currentUser}&item=${encodeURIComponent(item)}&amount=${amount}&desc=${encodeURIComponent(desc)}`)
  .then(() => fetchTransactions());

  document.getElementById("item").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("desc").value = "";
}

function clearAll() {
  if (confirm("Clear all transactions?")) {
    fetch(API_URL + "?action=clear")
    .then(() => fetchTransactions());
  }
}

function displayTransactions() {
  const list = document.getElementById("transactionList");
  list.innerHTML = "";
  let total = 0;
  transactions.forEach(t => {
    total += parseFloat(t.amount);
    const div = document.createElement("div");
    div.className = "transaction";
    div.innerHTML = `<strong>${t.user}</strong> bought <strong>${t.item}</strong> — ${parseFloat(t.amount).toLocaleString()} IQD
    ${t.description ? `<em>${t.description}</em>` : ""}<small style="opacity:0.7;display:block;">${t.date}</small>`;
    list.appendChild(div);
  });
  document.getElementById("total").textContent = `Total: ${total.toLocaleString()} IQD`;
}
