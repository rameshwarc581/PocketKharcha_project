document.addEventListener("DOMContentLoaded", () => {
    const signupForm = document.querySelector("form");

    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const fullName = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value.trim();
        const confirmPassword = document.getElementById("confirmPassword").value.trim();

        //  Validation checks
        if (!fullName || !email || !password || !confirmPassword) {
            alert("Please fill in all fields.");
            return;
        }

        if (password.length < 6) {
            alert(" Password must be at least 6 characters long.");
            return;
        }

        if (password !== confirmPassword) {
            alert(" Passwords do not match!");
            return;
        }

        //  Get existing users from localStorage
        const users = JSON.parse(localStorage.getItem("users")) || [];

        //  Check if email already exists
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            alert(" This email is already registered. Please sign in instead.");
            return;
        }

        //  Create new user object
        const newUser = {
            fullName,
            email,
            password,
            expenses: [] //  each user gets their own expense list
        };

        //  Save new user to localStorage
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        //  Confirmation + redirect
        alert(" Account created successfully! Please sign in to continue.");
        window.location.href = "signin.html";
    });
});
