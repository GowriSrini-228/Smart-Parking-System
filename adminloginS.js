function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    if (user === "AABGH" && pass === "8104") {
        sessionStorage.setItem("isAdmin", "true");
        alert("Login Successful! Go to Slots page to manage timers.");
        window.location.href = "slotS.html";
    } else {
        alert("Wrong credentials");
    }
}
// Logout function to clear admin session
function logout() {
    sessionStorage.removeItem("isAdmin");
    alert("Logged out successfully! Admin controls hidden on Slots page.");
    // Reload admin page
    window.location.reload();
}

// Hide logout button if admin is not logged in
window.onload = function() {
    const logoutBtn = document.getElementById("logout-btn");
    if (sessionStorage.getItem("isAdmin") === "true") {
        logoutBtn.style.display = "block";
    } else {
        logoutBtn.style.display = "none";
    }
};