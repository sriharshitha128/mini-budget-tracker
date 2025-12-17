// Array to store all expenses
let expenses = [];
let total = 0;

// Load saved expenses from localStorage on page load
window.onload = function() {
  const savedExpenses = localStorage.getItem("expenses");
  if (savedExpenses) {
    expenses = JSON.parse(savedExpenses);
    renderExpenses();
  }
}

// Function to add an expense
function addExpense() {
  const amountInput = document.getElementById('amount');
  const categoryInput = document.getElementById('category');

  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (!amount || amount <= 0) {
    alert("Enter a valid amount");
    return;
  }

  expenses.push({ amount, category });

  // Save updated expenses
  localStorage.setItem("expenses", JSON.stringify(expenses));

  renderExpenses();

  amountInput.value = '';
}

// Function to delete an expense
function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
}

// Function to render expenses, total, and category summary
function renderExpenses() {
  const expenseList = document.getElementById('expenseList');
  const categorySummaryList = document.getElementById('categorySummary');
  
  expenseList.innerHTML = "";
  categorySummaryList.innerHTML = "";
  total = 0;

  // Object to store category totals
  const categoryTotals = {};

  expenses.forEach((exp, index) => {
    total += exp.amount;

    // Update category totals
    if (categoryTotals[exp.category]) {
      categoryTotals[exp.category] += exp.amount;
    } else {
      categoryTotals[exp.category] = exp.amount;
    }

    // Create expense list item
    const li = document.createElement('li');
    li.textContent = `${exp.category}: $${exp.amount.toFixed(2)}`;

    // Color-code by category
    switch(exp.category) {
      case "Food": li.style.backgroundColor = "#ffcccc"; break;
      case "Travel": li.style.backgroundColor = "#add8e6"; break;
      case "Entertainment": li.style.backgroundColor = "#90ee90"; break;
      default: li.style.backgroundColor = "#ffffe0";
    }

    li.style.padding = "5px";
    li.style.margin = "5px 0";
    li.style.borderRadius = "4px";

    // Add delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.style.marginLeft = "10px";
    deleteBtn.style.cursor = "pointer";
    deleteBtn.onclick = function() {
      deleteExpense(index);
    }

    li.appendChild(deleteBtn);
    expenseList.appendChild(li);
  });

  // Update total
  document.getElementById('total').textContent = total.toFixed(2);

  // Render category summary
  for (let category in categoryTotals) {
    const li = document.createElement('li');
    li.textContent = `${category}: $${categoryTotals[category].toFixed(2)}`;
    categorySummaryList.appendChild(li);
  }
}
