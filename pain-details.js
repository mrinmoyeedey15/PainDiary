const params = new URLSearchParams(window.location.search);

const entryIndex = Number(params.get("entry"));

const painHistory = JSON.parse(
    localStorage.getItem("painHistory")
) || [];

const scoreElement = document.getElementById("detail-score");
const dateElement = document.getElementById("detail-date");
const locationElement = document.getElementById("detail-location");
const notesElement = document.getElementById("detail-notes");

const entry = painHistory[entryIndex];

if (
    params.get("entry") === null ||
    !Number.isInteger(entryIndex) ||
    entryIndex < 0 ||
    !entry
) {

    scoreElement.textContent = "--";
    dateElement.textContent = "--";
    locationElement.textContent = "--";
    notesElement.textContent = "No pain entry found.";

} else {

    scoreElement.textContent = entry.score;
    dateElement.textContent = entry.date;
    locationElement.textContent = entry.location || "--";
    notesElement.textContent = entry.notes || "No notes available.";

}
