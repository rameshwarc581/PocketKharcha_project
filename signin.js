document.addEventListener("DOMContentLoaded", () => {
    const signinForm = document.querySelector("form");

    signinForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value.trim();

        // Validation
        if (!email || !password) {
            alert("⚠️ Please enter both email and password.");
            return;
        }

        //  Fetch users from localStorage
        const users = JSON.parse(localStorage.getItem("users")) || [];

        //  Find user
        const matchedUser = users.find(
            user => user.email === email && user.password === password
        );

        if (!matchedUser) {
            alert("Invalid email or password. Please try again.");
            return;
        }

        // ✅ Save logged-in user session
        localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));

        // ✅ Redirect to dashboard
        alert(`✅ Welcome back, ${matchedUser.fullName}!`);
        window.location.href = "dashboard.html";
    });
});
