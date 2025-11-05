const addBtn = document.getElementById("addSessionBtn");
const popup = document.getElementById("popupForm");
const closePopup = document.getElementById("closePopup");
const saveBtn = document.getElementById("saveSessionBtn");
const sessionTable = document.getElementById("sessionTable");
const appointmentsCount = document.getElementById("appointmentsCount");

let sessions = JSON.parse(localStorage.getItem("sessions")) || [];

function renderSessions() {
  sessionTable.innerHTML = "";
  sessions.forEach((s, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.name}</td>
      <td>${s.therapy}</td>
      <td>${s.date}</td>
      <td><span class="status ${s.status}">${s.status.charAt(0).toUpperCase() + s.status.slice(1)}</span></td>
      <td><button class="deleteBtn" data-index="${i}">Delete</button></td>
    `;
    sessionTable.appendChild(tr);
  });
  appointmentsCount.textContent = `${sessions.length} Scheduled`;
  addDeleteListeners();
}

function addDeleteListeners() {
  document.querySelectorAll(".deleteBtn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = e.target.dataset.index;
      sessions.splice(index, 1);
      localStorage.setItem("sessions", JSON.stringify(sessions));
      renderSessions();
    });
  });
}

addBtn.addEventListener("click", () => popup.style.display = "flex");
closePopup.addEventListener("click", () => popup.style.display = "none");

saveBtn.addEventListener("click", () => {
  const name = document.getElementById("patientName").value.trim();
  const therapy = document.getElementById("therapyType").value;
  const date = document.getElementById("therapyDate").value;
  const status = document.getElementById("therapyStatus").value;

  if (!name || !therapy || !date) {
    alert("Please fill all fields!");
    return;
  }

  const newSession = { name, therapy, date, status };
  sessions.push(newSession);
  localStorage.setItem("sessions", JSON.stringify(sessions));

  popup.style.display = "none";
  document.getElementById("patientName").value = "";
  document.getElementById("therapyType").value = "";
  document.getElementById("therapyDate").value = "";
  renderSessions();
});

renderSessions();

let originalRows = [];

document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.getElementById("sessionTable");
  if (tbody) {
    originalRows = Array.from(tbody.rows).map(row => row.cloneNode(true));
  }
});

function searchByName() {
  const input = document.getElementById("nameSearch");
  const filter = input.value.trim().toLowerCase();
  const tbody = document.getElementById("sessionTable");
  if (!tbody) return;

  if (!originalRows.length) {
    originalRows = Array.from(tbody.rows).map(r => r.cloneNode(true));
  }

  if (filter === "") {
    tbody.innerHTML = "";
    originalRows.forEach(r => tbody.appendChild(r.cloneNode(true)));
    return;
  }

  const matching = [];
  const others = [];

  originalRows.forEach(row => {
    const cloned = row.cloneNode(true);
    const nameCell = cloned.getElementsByTagName("td")[0];
    const nameText = nameCell ? nameCell.textContent.toLowerCase() : "";

    if (nameText.includes(filter)) {
      matching.push(cloned);
    } else {
      others.push(cloned);
    }
  });

  tbody.innerHTML = "";
  matching.concat(others).forEach(r => tbody.appendChild(r));
}


