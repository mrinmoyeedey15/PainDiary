const painChart = document.getElementById("painchart");

let chart = null;

if (painChart && typeof Chart !== "undefined") {

    chart = new Chart(painChart, {

        type: "bar",

        data: {

            labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],

            datasets: [{

                label: "Daily Pain Score",
                data: [4, 2, 5, 7, 4, 6, 3],
                backgroundColor: "#8fb5ab",
                borderRadius: 6,
                borderSkipped: false,
                barThickness: 35

            }]

        },

        options: {

            scales: {

                y: {

                    min: 0,
                    max: 10,

                    ticks: {

                        stepSize: 2

                    }

                }

            }

        }

    });

}


function showSignIn() {

    document.getElementById("name-field").hidden = true;

    document.getElementById("confirm-field").hidden = true;

    document.getElementById("profile-title").textContent =
        "Welcome back";

    document.getElementById("profile-description").textContent =
        "Sign in to continue to your dashboard.";

    document.getElementById("login-button").textContent =
        "Sign in to PainDiary →";

    document.getElementById("signin-tab").classList.add("active");

    document.getElementById("signup-tab").classList.remove("active");

    document.getElementById("error-message").textContent = "";

}


function showSignUp() {

    document.getElementById("name-field").hidden = false;

    document.getElementById("confirm-field").hidden = false;

    document.getElementById("profile-title").textContent =
        "Create your account";

    document.getElementById("profile-description").textContent =
        "Start your journey towards better pain management.";

    document.getElementById("login-button").textContent =
        "Create account →";

    document.getElementById("signup-tab").classList.add("active");

    document.getElementById("signin-tab").classList.remove("active");

    document.getElementById("error-message").textContent = "";

}


function togglePassword() {

    const password = document.getElementById("password");

    const eyeIcon = document.getElementById("eye-icon");

    if (password.type === "password") {

        password.type = "text";

        eyeIcon.src = "eye-off.svg";

    } else {

        password.type = "password";

        eyeIcon.src = "eye.svg";

    }

}


function validateForm() {

    const fullname = document.getElementById("fullname").value.trim();

    const emailInput = document.getElementById("email");

    const email = emailInput.value.trim().toLowerCase();

    const password = document.getElementById("password").value;

    const confirmPassword = document.getElementById("confirm-password").value;

    const error = document.getElementById("error-message");

    const isSignUp = document.getElementById("signup-tab")
        .classList.contains("active");

    let users = JSON.parse(
        localStorage.getItem("paindiaryUsers")
    ) || [];

    const oldUser = JSON.parse(
        localStorage.getItem("paindiaryUser")
    );

    if (oldUser && !users.some(function(user) {

        return user.email === oldUser.email;

    })) {

        users.push(oldUser);

    }

    error.textContent = "";

    if (isSignUp && fullname === "") {

        error.textContent = "Please enter your full name.";

        return;

    }

    if (email === "" || !emailInput.checkValidity()) {

        error.textContent = "Please enter a valid email address.";

        return;

    }

    if (password.length < 8) {

        error.textContent = "Password must be at least 8 characters.";

        return;

    }

    if (isSignUp) {

        if (password !== confirmPassword) {

            error.textContent = "Passwords do not match.";

            return;

        }

        const existingUser = users.find(function(user) {

            return user.email === email;

        });

        if (existingUser) {

            error.textContent = "This email is already registered.";

            return;

        }

        const newUser = {

            name: fullname,
            email: email,
            password: password

        };

        users.push(newUser);

        localStorage.setItem(
            "paindiaryUsers",
            JSON.stringify(users)
        );

        localStorage.setItem(
            "paindiaryCurrentUser",
            JSON.stringify({

                name: fullname,
                email: email

            })
        );

    } else {

        const savedUser = users.find(function(user) {

            return user.email === email &&
                user.password === password;

        });

        if (!savedUser) {

            error.textContent = "Incorrect email or password.";

            return;

        }

        localStorage.setItem(
            "paindiaryCurrentUser",
            JSON.stringify({

                name: savedUser.name,
                email: savedUser.email

            })
        );

    }

    updateSidebarUserUI();

    document.getElementById("profile-dialog").close();

    document.querySelector(".login-form").reset();

    document.getElementById("password").type = "password";

    document.getElementById("eye-icon").src = "eye.svg";

    showSignIn();

}


let painHistory = JSON.parse(
    localStorage.getItem("painHistory")
) || [];


function savePain() {

    const painInput = document.getElementById("pain-score");

    const score = painInput.value;

    const location = document.getElementById("pain-location").value;

    const notes = document.getElementById("pain-notes").value;

    if (score === "" || !painInput.checkValidity()) {

        alert("Please select a pain level.");

        return;

    }

    const date = new Date().toLocaleDateString("en-GB");

    painHistory.unshift({

        date: date,
        score: Number(score),
        location: location,
        notes: notes

    });

    localStorage.setItem(
        "painHistory",
        JSON.stringify(painHistory)
    );

    updateTodayPainCard();

    const today = new Date().getDay();

    if (chart) {

        chart.data.datasets[0].data[today] = Number(score);

        chart.update();

    }

    showHistory();

    document.getElementById("pain-dialog").close();

    document.querySelector(".pain-form").reset();

}


function updateTodayPainCard() {

    const today = new Date().toLocaleDateString("en-GB");

    const todaysEntry = painHistory.find(function(entry) {

        return entry.date === today;

    });

    const painScore = document.querySelector(".pain-info h2");

    const painMessage = document.querySelector(".pain-info p");

    if (todaysEntry) {

        painScore.textContent = todaysEntry.score + "/10";

        painMessage.textContent = "Pain recorded today";

    } else {

        painScore.textContent = "--/10";

        painMessage.textContent = "No pain recorded yet";

    }

}


function showHistory() {

    const historyList = document.getElementById("history-list");

    historyList.innerHTML = "";

    if (painHistory.length === 0) {

        historyList.textContent = "No pain entries yet.";

        return;

    }

    painHistory.forEach(function(entry, index) {

        const item = document.createElement("a");

        item.className = "history-item";

        item.href = "pain-details.html?entry=" + index;

        const date = document.createElement("span");

        date.textContent = entry.date;

        const score = document.createElement("span");

        score.className = "history-score";

        score.textContent = entry.score + "/10";

        item.appendChild(date);

        item.appendChild(score);

        historyList.appendChild(item);

    });

}


document.querySelector(".login-form").addEventListener("submit", function(event) {

    event.preventDefault();

    validateForm();

});


showHistory();

updateTodayPainCard();