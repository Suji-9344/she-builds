// PennyPath - Income & Expense Tracker
// Transactions are stored locally in the browser using localStorage.

const STORAGE_KEY = "pennypath-transactions";
const THEME_KEY = "pennypath-theme";

const form = document.querySelector("#transactionForm");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");
const listElement = document.querySelector("#transactionList");
const searchInput = document.querySelector("#searchInput");
const filterType = document.querySelector("#filterType");
const sortOrder = document.querySelector("#sortOrder");
const toast = document.querySelector("#toast");

let transactions = loadTransactions();
let editingId = null;
let toastTimer;

const currency = amount => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 2
}).format(amount);

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.warn("Saved transactions could not be read.", error);
    return [];
  }
}

function saveTransactions() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    showToast("Could not save data in this browser.");
    console.error(error);
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function clearErrors() {
  ["description", "amount", "type", "category", "date"].forEach(name => {
    document.querySelector(`#${name}Error`).textContent = "";
  });
}

function validateForm() {
  clearErrors();
  let valid = true;
  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);

  if (!description) {
    document.querySelector("#descriptionError").textContent = "Please enter a description.";
    valid = false;
  }
  if (!amountInput.value || !Number.isFinite(amount) || amount <= 0) {
    document.querySelector("#amountError").textContent = "Enter an amount greater than zero.";
    valid = false;
  }
  if (!typeInput.value) {
    document.querySelector("#typeError").textContent = "Please choose a transaction type.";
    valid = false;
  }
  if (!categoryInput.value) {
    document.querySelector("#categoryError").textContent = "Please choose a category.";
    valid = false;
  }
  if (!dateInput.value) {
    document.querySelector("#dateError").textContent = "Please select a date.";
    valid = false;
  }
  return valid;
}

function resetForm() {
  form.reset();
  dateInput.value = new Date().toISOString().slice(0, 10);
  typeInput.value = "expense";
  editingId = null;
  document.querySelector("#submitButton").innerHTML = "<span>＋</span> Add transaction";
  document.querySelector("#cancelEdit").classList.add("hidden");
  clearErrors();
}

function handleSubmit(event) {
  event.preventDefault();
  if (!validateForm()) return;

  const transaction = {
    id: editingId || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    description: descriptionInput.value.trim(),
    amount: Number(amountInput.value),
    type: typeInput.value,
    category: categoryInput.value,
    date: dateInput.value
  };

  if (editingId) {
    transactions = transactions.map(item => item.id === editingId ? transaction : item);
    showToast("Transaction updated successfully.");
  } else {
    transactions = [transaction, ...transactions];
    showToast("Transaction added successfully.");
  }

  saveTransactions();
  resetForm();
  renderApp();
}

function deleteTransaction(id) {
  const selected = transactions.find(item => item.id === id);
  if (!selected) return;
  transactions = transactions.filter(item => item.id !== id);
  saveTransactions();
  if (editingId === id) resetForm();
  renderApp();
  showToast("Transaction deleted.");
}

function editTransaction(id) {
  const item = transactions.find(transaction => transaction.id === id);
  if (!item) return;
  editingId = id;
  descriptionInput.value = item.description;
  amountInput.value = item.amount;
  typeInput.value = item.type;
  categoryInput.value = item.category;
  dateInput.value = item.date;
  document.querySelector("#submitButton").innerHTML = "✓ Save changes";
  document.querySelector("#cancelEdit").classList.remove("hidden");
  clearErrors();
  descriptionInput.focus();
  document.querySelector("#formTitle").scrollIntoView({ behavior: "smooth", block: "center" });
}

function calculateTotals() {
  return transactions.reduce((totals, item) => {
    if (item.type === "income") totals.income += Number(item.amount);
    else totals.expense += Number(item.amount);
    return totals;
  }, { income: 0, expense: 0 });
}

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric"
  });
}

function renderSummary() {
  const { income, expense } = calculateTotals();
  document.querySelector("#totalIncome").textContent = currency(income);
  document.querySelector("#totalExpense").textContent = currency(expense);
  document.querySelector("#balance").textContent = currency(income - expense);
  document.querySelector("#snapshotCount").textContent = transactions.length;
  const share = income > 0 ? Math.round((expense / income) * 100) : 0;
  document.querySelector("#expenseShare").textContent = `${share}%`;
  document.querySelector("#transactionCount").textContent = `${transactions.length} ${transactions.length === 1 ? "entry" : "entries"}`;

  const insight = document.querySelector("#insightText");
  if (!transactions.length) {
    insight.textContent = "Start adding transactions to see a snapshot of your money habits.";
  } else if (income === 0 && expense > 0) {
    insight.textContent = `You have recorded ${currency(expense)} in expenses. Add your income to compare your spending.`;
  } else if (income - expense >= 0) {
    insight.textContent = `Good going! You have ${currency(income - expense)} remaining from your recorded income.`;
  } else {
    insight.textContent = `Your recorded expenses are ${currency(expense - income)} higher than your income.`;
  }
}

function getVisibleTransactions() {
  const query = searchInput.value.trim().toLowerCase();
  const type = filterType.value;
  return transactions
    .filter(item => type === "all" || item.type === type)
    .filter(item => `${item.description} ${item.category}`.toLowerCase().includes(query))
    .sort((a, b) => sortOrder.value === "newest"
      ? b.date.localeCompare(a.date)
      : a.date.localeCompare(b.date));
}

function renderTransactions() {
  const visible = getVisibleTransactions();
  if (!visible.length) {
    const hasTransactions = transactions.length > 0;
    listElement.innerHTML = `<div class="empty-state">
      <span class="empty-icon" aria-hidden="true">▤</span>
      <h3>${hasTransactions ? "No matching transactions" : "No transactions yet"}</h3>
      <p>${hasTransactions ? "Try changing your search or filter." : "Add your first income or expense to get started."}</p>
    </div>`;
    return;
  }

  listElement.innerHTML = visible.map(item => {
    const isIncome = item.type === "income";
    const symbol = isIncome ? "+" : "−";
    const icon = getCategoryIcon(item.category);
    return `<article class="transaction-item">
      <div class="transaction-icon" aria-hidden="true">${icon}</div>
      <div class="transaction-details">
        <p class="transaction-name" title="${escapeHTML(item.description)}">${escapeHTML(item.description)}</p>
        <p class="transaction-meta">${escapeHTML(item.category)} · ${formatDate(item.date)}</p>
      </div>
      <strong class="transaction-amount ${item.type}">${symbol}${currency(item.amount)}</strong>
      <div class="item-actions">
        <button type="button" data-action="edit" data-id="${item.id}" aria-label="Edit ${escapeHTML(item.description)}" title="Edit">✎</button>
        <button type="button" data-action="delete" data-id="${item.id}" aria-label="Delete ${escapeHTML(item.description)}" title="Delete">×</button>
      </div>
    </article>`;
  }).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function getCategoryIcon(category) {
  const icons = {
    Food: "🍽", Transport: "🚌", Education: "📚", Shopping: "🛍",
    Bills: "🧾", Salary: "💼", Allowance: "💰", Health: "♡", Other: "✦"
  };
  return icons[category] || "•";
}

function renderCategories() {
  const expenses = transactions.filter(item => item.type === "expense");
  const totals = expenses.reduce((result, item) => {
    result[item.category] = (result[item.category] || 0) + Number(item.amount);
    return result;
  }, {});
  const totalExpense = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const container = document.querySelector("#categorySummary");

  if (!entries.length) {
    container.innerHTML = '<p class="muted">Your category summary will appear here.</p>';
    return;
  }

  container.innerHTML = entries.map(([category, amount]) => {
    const percent = totalExpense ? (amount / totalExpense) * 100 : 0;
    return `<div class="category-row">
      <div class="category-info"><span>${getCategoryIcon(category)} &nbsp;${escapeHTML(category)}</span><span>${currency(amount)} · ${Math.round(percent)}%</span></div>
      <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
    </div>`;
  }).join("");
}

function renderApp() {
  renderSummary();
  renderTransactions();
  renderCategories();
}

function exportCSV() {
  if (!transactions.length) {
    showToast("There are no transactions to export.");
    return;
  }
  const headers = ["Description", "Amount", "Type", "Category", "Date"];
  const rows = transactions.map(item => [
    item.description, item.amount, item.type, item.category, item.date
  ]);
  const csv = [headers, ...rows].map(row =>
    row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")
  ).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "pennypath-transactions.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("CSV file exported.");
}

function applySavedTheme() {
  const dark = localStorage.getItem(THEME_KEY) === "dark";
  document.body.classList.toggle("dark", dark);
  const button = document.querySelector("#themeToggle");
  button.textContent = dark ? "☀" : "☾";
  button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}

form.addEventListener("submit", handleSubmit);
document.querySelector("#cancelEdit").addEventListener("click", resetForm);
searchInput.addEventListener("input", renderTransactions);
filterType.addEventListener("change", renderTransactions);
sortOrder.addEventListener("change", renderTransactions);
document.querySelector("#exportButton").addEventListener("click", exportCSV);

listElement.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === "edit") editTransaction(id);
  if (action === "delete") deleteTransaction(id);
});

document.querySelector("#themeToggle").addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  document.body.classList.toggle("dark", dark);
  localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  applySavedTheme();
});

document.querySelector("#todayLabel").textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "short", day: "numeric", month: "short", year: "numeric"
});
dateInput.value = new Date().toISOString().slice(0, 10);
applySavedTheme();
renderApp();
