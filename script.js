function validateForm() {
    let name = document.getElementById("name").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name.length < 2) {
        alert("Please enter a valid name (at least 2 characters).");
        return false;
    }

    if (message.length < 10) {
        alert("Please enter a message that is at least 10 characters long.");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}