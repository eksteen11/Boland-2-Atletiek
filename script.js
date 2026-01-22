const totals = JSON.parse(localStorage.getItem("totals")) || {
    yellow: 0,
    white: 0,
    black: 0
};

let events = JSON.parse(localStorage.getItem("events")) || [];
let currentPlaces = {1: null, 2: null, 3: null};

const yellowTotal = document.getElementById("yellowTotal");
const whiteTotal = document.getElementById("whiteTotal");
const blackTotal = document.getElementById("blackTotal");
const eventNameInput = document.getElementById("eventName");
const recordCheck = document.getElementById("recordCheck");
const tableBody = document.querySelector("#eventTable tbody");
const eventTable = document.getElementById("eventTable");

function updateTotals() {
    yellowTotal.textContent = totals.yellow;
    whiteTotal.textContent = totals.white;
    blackTotal.textContent = totals.black;
}

function clearSelections() {
    currentPlaces = {1: null, 2: null, 3: null};
    document.querySelectorAll(".buttons button").forEach(b => b.classList.remove("selected"));
    recordCheck.checked = false;
    eventNameInput.value = "";
}

document.querySelectorAll(".buttons").forEach(group => {
    const place = group.dataset.place;
    group.querySelectorAll("button").forEach(button => {
        button.onclick = () => {
            group.querySelectorAll("button").forEach(b => b.classList.remove("selected"));
            button.classList.add("selected");
            currentPlaces[place] = button.dataset.team;
        };
    });
});

document.getElementById("saveEvent").onclick = () => {
    if (!currentPlaces[1] || !currentPlaces[2] || !currentPlaces[3]) {
        alert("Please select 1st, 2nd and 3rd place");
        return;
    }

    const event = {
        name: eventNameInput.value || "Unnamed event",
        first: currentPlaces[1],
        second: currentPlaces[2],
        third: currentPlaces[3],
        record: recordCheck.checked
    };

    totals[event.first] += 10 + (event.record ? 2 : 0);
    totals[event.second] += 5;
    totals[event.third] += 2;

    events.push(event);

    localStorage.setItem("totals", JSON.stringify(totals));
    localStorage.setItem("events", JSON.stringify(events));

    loadEvents();
    updateTotals();
    clearSelections();
};

function loadEvents() {
    tableBody.innerHTML = "";
    events.forEach((event, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${event.name}</td>
            <td>${event.first}</td>
            <td>${event.second}</td>
            <td>${event.third}</td>
            <td><button onclick="deleteEvent(${index})">X</button></td>
        `;
        tableBody.appendChild(row);
    });
}

window.deleteEvent = function(index) {
    const event = events[index];

    totals[event.first] -= 10 + (event.record ? 2 : 0);
    totals[event.second] -= 5;
    totals[event.third] -= 2;

    events.splice(index, 1);

    localStorage.setItem("totals", JSON.stringify(totals));
    localStorage.setItem("events", JSON.stringify(events));

    loadEvents();
    updateTotals();
};

document.getElementById("toggleEvents").onclick = () => {
    eventTable.classList.toggle("hidden");
};

document.getElementById("newCompetition").onclick = () => {
    if (!confirm("Start a new competition? This will reset everything.")) return;

    totals.yellow = 0;
    totals.white = 0;
    totals.black = 0;
    events = [];

    localStorage.clear();

    updateTotals();
    loadEvents();
    clearSelections();
};

updateTotals();
loadEvents();
