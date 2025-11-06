document.addEventListener("DOMContentLoaded", () => {
    const date = document.getElementById("date");
    const name = document.getElementById("name");
    const desc = document.getElementById("desc");
    const category = document.getElementById("category");
    const price = document.getElementById("price");
    const addBtn = document.getElementById("addBtn");
    const expenseTable = document.getElementById("expenseTable");
    const totalExpense = document.getElementById("totalExpense");
    const totalTransactions = document.getElementById("totalTransactions");
    const topCategory = document.getElementById("topCategory");
    const logoutBtn = document.getElementById("logoutBtn");
    const usernameDisplay = document.getElementById("usernameDisplay");

    // ✅ Check if user is logged in
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
        alert("Please sign in first!");
        window.location.href = "signin.html";
        return;
    }

    if (usernameDisplay) {
        usernameDisplay.textContent = loggedInUser.fullName || "User";
    }

    // ✅ Each user has a unique key in localStorage
    const userKey = `expenses_${loggedInUser.email}`;

    // ✅ Load that user’s expense data
    let expenses = JSON.parse(localStorage.getItem(userKey)) || [];

    // ✅ Render Table
    function renderTable() {
        expenseTable.innerHTML = "";
        let total = 0;
        let categoryCount = {};

        expenses.forEach((exp, index) => {
            total += exp.price;
            categoryCount[exp.category] = (categoryCount[exp.category] || 0) + exp.price;

            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${exp.date}</td>
                <td>${exp.name}</td>
                <td>${exp.desc || "-"}</td>
                <td>${exp.category}</td>
                <td>₹${exp.price.toFixed(2)}</td>
                <td>
                    <button class="btn btn-sm btn-warning" onclick="editExpense(${index})">
                        <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteExpense(${index})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>`;
            expenseTable.appendChild(row);
        });

        totalExpense.textContent = `₹${total.toFixed(2)}`;
        totalTransactions.textContent = expenses.length;
        topCategory.textContent =
            Object.keys(categoryCount).length > 0
                ? Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0][0]
                : "-";

        updateChart(categoryCount);
        localStorage.setItem(userKey, JSON.stringify(expenses)); // ✅ save per-user data
    }

    // ✅ Add Expense
    addBtn.addEventListener("click", () => {
        if (!date.value || !name.value || !category.value || !price.value) {
            alert("⚠️ Please fill all required fields!");
            return;
        }

        const newExpense = {
            date: date.value,
            name: name.value.trim(),
            desc: desc.value.trim() || "-",
            category: category.value,
            price: parseFloat(price.value),
        };

        expenses.push(newExpense);
        localStorage.setItem(userKey, JSON.stringify(expenses));

        date.value = name.value = desc.value = category.value = price.value = "";
        alert("✅ Expense added successfully!");
        renderTable();
    });

    // ✅ Delete Expense
    window.deleteExpense = (index) => {
        if (confirm("🗑️ Are you sure you want to delete this expense?")) {
            expenses.splice(index, 1);
            localStorage.setItem(userKey, JSON.stringify(expenses));
            renderTable();
        }
    };

    // ✅ Edit Expense
    window.editExpense = (index) => {
        const exp = expenses[index];
        date.value = exp.date;
        name.value = exp.name;
        desc.value = exp.desc;
        category.value = exp.category;
        price.value = exp.price;
        deleteExpense(index);
    };

    // ✅ Logout Functionality
    logoutBtn.addEventListener("click", () => {
        if (confirm("🚪 Are you sure you want to log out?")) {
            localStorage.removeItem("loggedInUser");
            window.location.href = "signin.html";
        }
    });

    // ✅ Chart.js Setup
    let chart;
    function updateChart(categoryCount) {
        const ctx = document.getElementById("expenseChart").getContext("2d");
        const categories = Object.keys(categoryCount);
        const amounts = Object.values(categoryCount);

        if (chart) chart.destroy();
        chart = new Chart(ctx, {
            type: "doughnut",
            data: {
                labels: categories,
                datasets: [
                    {
                        data: amounts,
                        backgroundColor: [
                            "#36a2eb", "#ff6384", "#ffcd56",
                            "#4bc0c0", "#9966ff", "#ff9f40",
                            "#ef476f", "#06d6a0"
                        ]
                    }
                ]
            },
            options: {
                plugins: { legend: { position: "bottom" } },
                cutout: "65%"
            }
        });
    }

    // ✅ Initial Render
    renderTable();
});
