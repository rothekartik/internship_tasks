function validateEmail() {
    const email = document.getElementById("email").value;
    const message = document.getElementById("message");

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (regex.test(email)) {
        message.innerHTML = "Valid Email Address";
        message.style.color = "green";
    } else {
        message.innerHTML = "Invalid Email Address";
        message.style.color = "red";
    }
}