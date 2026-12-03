
const QUEUE_KEY = "richcareQueues";
const APPOINTMENT_KEY = "richcareAppointments";
const ADMIN_PASSWORD = "richcare1214";

function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function safe(value) {
    return String(value || "N/A").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// LOGIN
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const password = document.getElementById("password").value;

    if (password === ADMIN_PASSWORD) {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("dashboard").style.display = "flex";
        loadDashboard();
    } else {
        document.getElementById("error").textContent = "Incorrect password!";
    }
});

// LOAD DASHBOARD
function loadDashboard() {
    const queues = getData(QUEUE_KEY);
    const appointments = getData(APPOINTMENT_KEY);

    document.getElementById("patientCount").textContent = queues.length;
    document.getElementById("appointmentCount").textContent = appointments.length;

    document.getElementById("pendingCount").textContent =
        appointments.filter(a => (a.status || "Pending") === "Pending").length;

    // PATIENT RECORDS
    const patientTable = document.getElementById("patientTable");
    patientTable.innerHTML = "";

    if (queues.length === 0) {
        patientTable.innerHTML =
            `<tr><td colspan="6">No patient records yet.</td></tr>`;
    }

    queues.forEach((p, index) => {
        const status = p.status || "Waiting";

        patientTable.innerHTML += `
            <tr>
                <td>${safe(p.queueNumber)}</td>
                <td>${safe(p.name)}</td>
                <td>${safe(p.contact)}</td>
                <td>${safe(p.service)}</td>
                <td>
                    <span class="status ${status.toLowerCase()}">
                        ${safe(status)}
                    </span>
                </td>
                <td>
                    <select class="status-select"
                        onchange="changeQueueStatus(${index}, this.value)">
                        <option ${status === "Waiting" ? "selected" : ""}>Waiting</option>
                        <option ${status === "Serving" ? "selected" : ""}>Serving</option>
                        <option ${status === "Completed" ? "selected" : ""}>Completed</option>
                        <option ${status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                    </select>
                </td>
            </tr>`;
    });

    // APPOINTMENT RECORDS
    const appointmentTable = document.getElementById("appointmentTable");
    appointmentTable.innerHTML = "";

    if (appointments.length === 0) {
        appointmentTable.innerHTML =
            `<tr><td colspan="7">No appointment records yet.</td></tr>`;
    }

    appointments.forEach((a, index) => {
        const status = a.status || "Pending";

        appointmentTable.innerHTML += `
            <tr>
                <td>${safe(a.name)}</td>
                <td>${safe(a.contact)}</td>
                <td>${safe(a.date)}</td>
                <td>${safe(a.time)}</td>
                <td>${safe(a.reason)}</td>
                <td>
                    <span class="status ${status.toLowerCase()}">
                        ${safe(status)}
                    </span>
                </td>
                <td>
                    <select class="status-select"
                        onchange="changeAppointmentStatus(${index}, this.value)">
                        <option ${status === "Pending" ? "selected" : ""}>Pending</option>
                        <option ${status === "Approved" ? "selected" : ""}>Approved</option>
                        <option ${status === "Completed" ? "selected" : ""}>Completed</option>
                        <option ${status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                    </select>
                </td>
            </tr>`;
    });
}

// UPDATE QUEUE STATUS
function changeQueueStatus(index, status) {
    const queues = getData(QUEUE_KEY);

    if (!queues[index]) return;

    queues[index].status = status;
    saveData(QUEUE_KEY, queues);
    loadDashboard();
}

// UPDATE APPOINTMENT STATUS
function changeAppointmentStatus(index, status) {
    const appointments = getData(APPOINTMENT_KEY);

    if (!appointments[index]) return;

    appointments[index].status = status;
    saveData(APPOINTMENT_KEY, appointments);
    loadDashboard();
}

// LOGOUT
function logout() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("password").value = "";
    document.getElementById("error").textContent = "";
}
