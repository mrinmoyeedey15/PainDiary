const painHistory = JSON.parse(
    localStorage.getItem("painHistory")
) || [];

const timeline = document.getElementById("timeline-entries");
const monthInput = document.getElementById("history-month");
const emptyMessage = document.getElementById("empty-history");

let selectedFilter = "All";

const currentDate = new Date();

monthInput.value =
    currentDate.getFullYear() + "-" +
    String(currentDate.getMonth() + 1).padStart(2, "0");


function getEntryDate(dateString) {

    const parts = dateString.split("/");

    return new Date(
        Number(parts[2]),
        Number(parts[1]) - 1,
        Number(parts[0])
    );

}


function getSelectedMonthEntries() {

    return painHistory.filter(function(entry) {

        const date = getEntryDate(entry.date);

        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();

        return monthInput.value === year + "-" + month;

    });

}


function updateSummary(entries) {

    const averageElement = document.getElementById("monthly-average");
    const lowestElement = document.getElementById("lowest-pain");
    const lowestDate = document.getElementById("lowest-date");
    const commonArea = document.getElementById("common-area");
    const commonPercentage = document.getElementById("common-area-percentage");

    if (entries.length === 0) {

        averageElement.textContent = "--";
        lowestElement.textContent = "--";
        lowestDate.textContent = "No records available";
        commonArea.textContent = "--";
        commonPercentage.textContent = "No location data available";

        return;

    }

    const totalScore = entries.reduce(function(total, entry) {

        return total + entry.score;

    }, 0);

    const average = (totalScore / entries.length).toFixed(1);

    averageElement.innerHTML = average + "<small>/10</small>";


    const lowestEntry = entries.reduce(function(lowest, entry) {

        return entry.score < lowest.score ? entry : lowest;

    });

    lowestElement.innerHTML =
        lowestEntry.score + "<small>/10</small>";

    lowestDate.textContent = lowestEntry.date;


    const locationCounts = {};

    entries.forEach(function(entry) {

        const location = entry.location || "Not specified";

        locationCounts[location] =
            (locationCounts[location] || 0) + 1;

    });

    const mostCommon = Object.entries(locationCounts).reduce(
        function(previous, current) {

            return current[1] > previous[1] ? current : previous;

        }
    );

    commonArea.textContent = mostCommon[0];

    const percentage = Math.round(
        (mostCommon[1] / entries.length) * 100
    );

    commonPercentage.textContent =
        percentage + "% of your entries";

}


function showTimeline() {

    timeline.innerHTML = "";

    const monthlyEntries = getSelectedMonthEntries();

    const filteredEntries = monthlyEntries.filter(function(entry) {

        return selectedFilter === "All" ||
            (entry.location || "").toLowerCase() ===
            selectedFilter.toLowerCase();

    });

    updateSummary(monthlyEntries);

    emptyMessage.hidden = filteredEntries.length !== 0;

    filteredEntries.forEach(function(entry) {

        const row = document.createElement("tr");

        const dateCell = document.createElement("td");
        dateCell.textContent = entry.date;

        const scoreCell = document.createElement("td");

        const scoreBadge = document.createElement("span");
        scoreBadge.className = "timeline-score";
        scoreBadge.textContent = entry.score + "/10";

        scoreCell.appendChild(scoreBadge);

        const areaCell = document.createElement("td");
        areaCell.textContent = entry.location || "Not specified";

        const triggerCell = document.createElement("td");
        triggerCell.textContent = "Not recorded";

        const noteCell = document.createElement("td");
        noteCell.textContent = entry.notes || "No notes added";

        row.appendChild(dateCell);
        row.appendChild(scoreCell);
        row.appendChild(areaCell);
        row.appendChild(triggerCell);
        row.appendChild(noteCell);

        timeline.appendChild(row);

    });

}


document.querySelectorAll(".filter-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        document.querySelector(".filter-btn.active")
            .classList.remove("active");

        button.classList.add("active");

        selectedFilter = button.dataset.filter;

        showTimeline();

    });

});


monthInput.addEventListener("change", showTimeline);

showTimeline();

function updatePainChart() {

    const today = new Date();

    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());

    const labels = [];
    const scores = [];

    for (let i = 0; i < 7; i++) {

        const currentDate = new Date(startOfWeek);
        currentDate.setDate(startOfWeek.getDate() + i);

        const day = String(currentDate.getDate()).padStart(2, "0");
        const month = String(currentDate.getMonth() + 1).padStart(2, "0");
        const year = currentDate.getFullYear();

        const dateString = `${day}/${month}/${year}`;

        labels.push(
            currentDate.toLocaleDateString("en-US", {
                weekday: "short"
            })
        );

        const entry = painHistory.find(function(item) {
            return item.date === dateString;
        });

        scores.push(entry ? entry.score : null);
    }

    chart.data.labels = labels;
    chart.data.datasets[0].data = scores;

    chart.update();
}