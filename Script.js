function checkPassword() {
    const enteredPass = document.getElementById("passwordInput").value;
    const loginSection = document.getElementById("login-screen");
    const transcriptSection = document.getElementById("transcript-container");

    // Hardcoded password as per rubric requirements
    if (enteredPass === "frankbutt") {
        loginSection.style.display = "none";
        transcriptSection.style.display = "block";
    } else {
        alert("Incorrect password. Please try again.");
    }
}