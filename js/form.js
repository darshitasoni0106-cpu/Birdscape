// Check the contact form before it is submitted.
function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value.trim();
    let result = document.getElementById("formMessage");

    if (name === "" || email === "" || subject === "" || message === "") {
        result.style.color = "red";
        result.innerText = "Please fill in all the fields.";
        return false;
    }

    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        result.style.color = "red";
        result.innerText = "Please enter a valid email address.";
        return false;
    }

    if (message.length < 10) {
        result.style.color = "red";
        result.innerText = "Please write at least 10 characters in your message.";
        return false;
    }

    result.style.color = "green";
    result.innerText = "Thank you, " + name + "! Your form has been checked successfully.";
    document.getElementById("contactForm").reset();

    // This is a front-end college project; no message is sent to a server.
    return false;
}