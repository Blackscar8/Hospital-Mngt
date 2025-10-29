// Get elements
const form = document.getElementById("patientForm");
const tableBody = document.getElementById("tableBody");
const saveBtn = document.getElementById("saveBtn");

// Load patients from localStorage
let patients = JSON.parse(localStorage.getItem("patients")) || [];

// Display patients
function displayPatients() {
  tableBody.innerHTML = "";
  if (patients.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="7" class="no-data">No patients added yet</td></tr>';
    return;
  }
  patients.forEach((p, index) => {
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${p.name}</td>
        <td>${p.age}</td>
        <td>${p.gender}</td>
        <td>${p.disease}</td>
        <td>${p.phone}</td>
        <td>
          <button class="edit-btn" onclick="editPatient(${index})">Edit</button>
          <button class="delete-btn" onclick="deletePatient(${index})">Delete</button>
        </td>
      </tr>`;
    tableBody.innerHTML += row;
  });
}

// Add or Update Patient
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("patientId").value;
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value;
  const gender = document.getElementById("gender").value;
  const disease = document.getElementById("disease").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !age || !gender) {
    alert("Please fill in all required fields!");
    return;
  }

  const newPatient = { name, age, gender, disease, phone };

  if (id) {
    // Update existing patient
    patients[id] = newPatient;
    saveBtn.textContent = "Add Patient";
  } else {
    // Add new patient
    patients.push(newPatient);
  }

  // Save to localStorage
  localStorage.setItem("patients", JSON.stringify(patients));
  displayPatients();
  form.reset();
  document.getElementById("patientId").value = "";
});

// Edit Patient
function editPatient(index) {
  const p = patients[index];
  document.getElementById("patientId").value = index;
  document.getElementById("name").value = p.name;
  document.getElementById("age").value = p.age;
  document.getElementById("gender").value = p.gender;
  document.getElementById("disease").value = p.disease;
  document.getElementById("phone").value = p.phone;
  saveBtn.textContent = "Update Patient";
}

// Delete Patient
function deletePatient(index) {
  if (confirm("Are you sure you want to delete this patient?")) {
    patients.splice(index, 1);
    localStorage.setItem("patients", JSON.stringify(patients));
    displayPatients();
  }
}

// Initial display
displayPatients();
