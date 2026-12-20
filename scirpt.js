const form = document.querySelector("#contactForm");
const result = document.querySelector("#result");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();
    if (name === "" || email === "" || subject === "" || message === "") {
        result.innerText = "Please fill all fields.";
        result.style.color = "red";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        result.innerText = "Please enter a valid email address.";

        result.style.color = "red";

        return;

    }
    result.innerText = "Form validated successfully!";

    result.style.color = "green";

    form.reset();
});