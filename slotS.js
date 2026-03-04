let slotTimers = {};

document.addEventListener("DOMContentLoaded", function () {
    // ✅ Check if admin is logged in
    let isAdmin = sessionStorage.getItem("isAdmin");

    // Select all start button & input divs
    let controls = document.querySelectorAll(".admin-controls");

    if (isAdmin === "true") {
        // Show admin controls only if logged in
        controls.forEach(control => control.style.display = "block");
    } else {
        // Hide them if not admin
        controls.forEach(control => control.style.display = "none");
    }
});

// Timer function
function startTimer(slotNumber) {
    let isAdmin = sessionStorage.getItem("isAdmin");
    if (isAdmin !== "true") {
        alert("Only Admin Can Start Timer");
        return;
    }

    let duration = document.getElementById("duration" + slotNumber).value;
    duration = parseInt(duration);
    if (!duration || duration <= 0) {
        alert("Please enter valid duration");
        return;
    }

    let timeLeft = duration * 60;
    let statusEl = document.getElementById("status" + slotNumber);
    let timerEl = document.getElementById("timer" + slotNumber);
    let slotBox = document.getElementById("slot" + slotNumber);

    statusEl.innerText = "Occupied";
    slotBox.classList.remove("available");
    slotBox.classList.add("occupied");

    // Display initial time
    updateTimerDisplay(timerEl, timeLeft);

    // Clear previous timer if exists
    if (slotTimers[slotNumber]) {
        clearInterval(slotTimers[slotNumber]);
    }

    // Start countdown
    slotTimers[slotNumber] = setInterval(() => {
        timeLeft--;
        updateTimerDisplay(timerEl, timeLeft);

        if (timeLeft <= 0) {
            clearInterval(slotTimers[slotNumber]);
            slotTimers[slotNumber] = null;

            // Reset slot
            duration = "";
            timerEl.innerText = "";
            statusEl.innerText = "Available";
            slotBox.classList.remove("occupied");
            slotBox.classList.add("available");

            alert("Time Over for Slot " + slotNumber);
        }
    }, 1000);
}

// Helper function
function updateTimerDisplay(element, timeLeft) {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    element.innerText = minutes + ":" + (seconds < 10 ? "0" + seconds : seconds);
}

// Logout function
function logout() {
    sessionStorage.removeItem("isAdmin");
    window.location.href = "adminloginS.html";
}