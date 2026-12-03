const QUEUE_KEY = "richcareQueues";
const APPOINTMENT_KEY = "richcareAppointments";

function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("active");
}

const appointmentDate = document.getElementById("appointmentDate");

if (appointmentDate) {
    appointmentDate.min = new Date().toLocaleDateString("en-CA");
}

const queueForm = document.getElementById("queueForm");

if (queueForm) {
    queueForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const queues = getData(QUEUE_KEY);

        const nextNumber = queues.length + 1;
        const queueNumber = "RC-" + String(nextNumber).padStart(3, "0");

        const patient = {
            id: Date.now().toString(),
            queueNumber: queueNumber,
            name: document.getElementById("fullName").value.trim(),
            schoolId: document.getElementById("schoolId").value.trim(),
            type: document.getElementById("patientType").value,
            contact: document.getElementById("contact").value.trim(),
            service: document.getElementById("service").value,
            reason: document.getElementById("reason").value.trim(),
            status: "Waiting",
            date: new Date().toLocaleDateString()
        };

        queues.push(patient);
        saveData(QUEUE_KEY, queues);

        document.getElementById("ticketNumber").textContent = queueNumber;
        document.getElementById("ticketName").textContent = patient.name;
        document.getElementById("ticketService").textContent = patient.service;
        document.getElementById("ticketType").textContent = patient.type;
        document.getElementById("ticketStatus").textContent = "Waiting";

        document.getElementById("ticketResult").classList.remove("hidden");

        queueForm.reset();

        document.getElementById("ticketResult").scrollIntoView({
            behavior: "smooth"
        });
    });
}

const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const appointments = getData(APPOINTMENT_KEY);

        const date = document.getElementById("appointmentDate").value;
        const time = document.getElementById("appointmentTime").value;

        if (date < new Date().toLocaleDateString("en-CA")) {
            alert("Please choose a valid appointment date.");
            return;
        }

        const appointment = {
            id: Date.now().toString(),
            name: document.getElementById("appointmentName").value.trim(),
            schoolId: document.getElementById("appointmentId").value.trim(),
            contact: document.getElementById("appointmentContact").value.trim(),
            date: date,
            time: time,
            reason: document.getElementById("appointmentReason").value.trim(),
            status: "Pending"
        };

        appointments.push(appointment);
        saveData(APPOINTMENT_KEY, appointments);

        document.getElementById("appointmentMessage").textContent =
            "Your appointment request for " + date + " at " + time +
            " has been submitted. Please wait for clinic staff confirmation.";

        document.getElementById("appointmentResult").classList.remove("hidden");

        appointmentForm.reset();

        document.getElementById("appointmentResult").scrollIntoView({
            behavior: "smooth"
        });
    });
}

function checkStatus() {
    const number = document.getElementById("searchTicket").value.trim().toUpperCase();
    const result = document.getElementById("statusResult");

    if (!number) {
        result.innerHTML = "<p>Please enter your queue number.</p>";
        return;
    }

    const queues = getData(QUEUE_KEY);
    const patient = queues.find(q => q.queueNumber === number);

    if (!patient) {
        result.innerHTML = "<p>Queue number not found. Please check again.</p>";
        return;
    }

    result.innerHTML = `
        <div class="ticket">
            <h3>Queue Information</h3>
            <h2>${patient.queueNumber}</h2>
            <p>Patient: <strong>${escapeHTML(patient.name)}</strong></p>
            <p>Service: <strong>${escapeHTML(patient.service)}</strong></p>
            <p>Status: <strong>${escapeHTML(patient.status)}</strong></p>
        </div>
    `;
}

function printTicket() {
    window.print();
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}