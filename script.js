const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const totalStudents = document.getElementById("totalStudents");
const searchInput = document.getElementById("search");

const rollInput = document.getElementById("roll");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const marksInput = document.getElementById("marks");
const editIndex = document.getElementById("editIndex");

let students = JSON.parse(
    localStorage.getItem("students")
) || [];

// Save student records
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display student records
function displayStudents(data = students) {

    studentList.innerHTML = "";

    totalStudents.textContent = students.length;

    if (data.length === 0) {
        studentList.innerHTML =
            `<tr><td colspan="6" class="empty">
            No student records found
            </td></tr>`;
        return;
    }

    data.forEach((student) => {

        const row = document.createElement("tr");

        [
            student.roll,
            student.name,
            student.email,
            student.course,
            student.marks
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => {
            editStudent(student.roll);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => {
            deleteStudent(student.roll);
        });

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);
    });
}

// Add or Update student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        roll: rollInput.value.trim(),
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim(),
        marks: Number(marksInput.value)
    };

    if (
        !student.roll ||
        !student.name ||
        !student.email ||
        !student.course
    ) {
        alert("Please fill all fields");
        return;
    }

    if (student.marks < 0 || student.marks > 100) {
        alert("Marks must be between 0 and 100");
        return;
    }

    const index = students.findIndex(
        s => s.roll === editIndex.value
    );

    if (editIndex.value !== "") {

        // Update existing student
        const duplicate = students.some(
            (s, i) => s.roll === student.roll && i !== index
        );

        if (duplicate) {
            alert("Roll number already exists");
            return;
        }

        students[index] = student;
        alert("Student updated successfully!");

    } else {

        // Add new student
        const duplicate = students.some(
            s => s.roll === student.roll
        );

        if (duplicate) {
            alert("Roll number already exists");
            return;
        }

        students.push(student);
        alert("Student added successfully!");
    }

    saveStudents();
    displayStudents();
    resetForm();
});

// Edit student
function editStudent(roll) {

    const index = students.findIndex(
        student => student.roll === roll
    );

    if (index === -1) return;

    const student = students[index];

    rollInput.value = student.roll;
    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;
    marksInput.value = student.marks;

    editIndex.value = student.roll;

    document.getElementById("formTitle").textContent =
        "Edit Student";

    document.getElementById("submitBtn").textContent =
        "Update Student";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete student
function deleteStudent(roll) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    students = students.filter(
        student => student.roll !== roll
    );

    saveStudents();
    displayStudents();

    if (editIndex.value === roll) {
        resetForm();
    }
}

// Clear form
function resetForm() {

    studentForm.reset();
    editIndex.value = "";

    document.getElementById("formTitle").textContent =
        "Add New Student";

    document.getElementById("submitBtn").textContent =
        "Add Student";
}

// Search students
searchInput.addEventListener("input", function() {

    const value = searchInput.value.toLowerCase().trim();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(value) ||
        student.roll.toLowerCase().includes(value)
    );

    displayStudents(filteredStudents);
});