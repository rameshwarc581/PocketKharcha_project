// Initialize EmailJS
(function() {
    emailjs.init("YOUR_EMAILJS_USER_ID"); // Replace with your EmailJS User ID
})();

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", function(e) {
        e.preventDefault(); // Prevent default form submission

        // Send email using EmailJS
        emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
            .then(() => {
                alert("Message sent successfully!");
                form.reset(); // Reset the form after sending
            }, (err) => {
                console.error("Error sending email:", err);
                alert("Failed to send message. Please try again.");
            });
    });
});
