function openProfileDialog() {

    const dialog = document.getElementById("profile-dialog");

    if (!dialog) {

        window.location.href = "index.html#profile";
        return;

    }

    if (!dialog.open) {

        showSignIn();

        dialog.showModal();

    }

}


function openPainDialog() {

    const dialog = document.getElementById("pain-dialog");

    if (dialog && !dialog.open) {

        dialog.showModal();

    }

}


function handleLogPainClick(event) {

    event.preventDefault();

    const dialog = document.getElementById("pain-dialog");

    if (dialog) {

        openPainDialog();

    } else {

        window.location.href = "index.html#log-pain";

    }

}


function toggleAccountMenu() {

    const currentUser = JSON.parse(
        localStorage.getItem("paindiaryCurrentUser")
    );

    if (!currentUser) {

        openProfileDialog();
        return;

    }

    const menu = document.getElementById("account-menu");

    if (menu) {

        menu.hidden = !menu.hidden;

    }

}


function logoutUser() {

    const confirmLogout = confirm(
        "Are you sure you want to log out?"
    );

    if (confirmLogout) {

        localStorage.removeItem("paindiaryCurrentUser");

        updateSidebarUserUI();

        const menu = document.getElementById("account-menu");

        if (menu) {

            menu.hidden = true;

        }

    }

}


function updateSidebarUserUI() {

    const currentUser = JSON.parse(
        localStorage.getItem("paindiaryCurrentUser")
    );

    document.querySelectorAll(".profile-name").forEach(function(item) {

        item.textContent = currentUser
            ? currentUser.name
            : "Guest User";

    });

    document.querySelectorAll(".profile-description").forEach(function(item) {

        item.textContent = currentUser
            ? currentUser.email
            : "Sign in to your account";

    });

    const welcome = document.querySelector(".welcome-text h1");

    if (welcome) {

        welcome.textContent = currentUser
            ? "Welcome, " + currentUser.name
            : "Welcome to PainDiary";

    }

}


function checkPageAction() {

    if (window.location.hash === "#profile" &&
        document.getElementById("profile-dialog")) {

        openProfileDialog();

        window.history.replaceState(
            null, "", window.location.pathname
        );

    }

    if (window.location.hash === "#log-pain" &&
        document.getElementById("pain-dialog")) {

        openPainDialog();

        window.history.replaceState(
            null, "", window.location.pathname
        );

    }

}


document.addEventListener("DOMContentLoaded", function() {

    updateSidebarUserUI();

    checkPageAction();

});


window.addEventListener("hashchange", checkPageAction);