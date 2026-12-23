fetch("sidebar.html")

    .then(function(response) {

        if (!response.ok) {

            throw new Error("Sidebar could not be loaded.");

        }

        return response.text();

    })

    .then(function(html) {

        document.getElementById("sidebar-container").innerHTML = html;

        let currentPage = window.location.pathname.split("/").pop();

        if (currentPage === "") {

            currentPage = "index.html";

        }

        if (currentPage === "pain-details.html") {

            currentPage = "pain-history.html";

        }

        const menuItems = document.querySelectorAll(".sidebar-menu li");

        menuItems.forEach(function(item) {

            const link = item.querySelector("a");

            item.classList.remove("active");

            if (link.getAttribute("href") === currentPage) {

                item.classList.add("active");

                link.setAttribute("aria-current", "page");

            }

        });

        updateSidebarUserUI();

    })

    .catch(function(error) {

        console.error(error);

    });