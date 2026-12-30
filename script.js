
let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

const studentForm = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const studentList = document.getElementById("studentList");
const submitBtn = document.getElementById("submitBtn");

// CREATE AND UPDATE
studentForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const student = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim()
    };

    if (editIndex === -1) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
        submitBtn.textContent = "Add Student";
    }

    saveData();
    displayStudents();
    studentForm.reset();
});

// READ
function displayStudents() {
    studentList.innerHTML = "";

    students.forEach(function(student, index) {
        const row = document.createElement("tr");

        [student.name, student.email, student.course].forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", function() {
            editStudent(index);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", function() {
            deleteStudent(index);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);
    });
}

// UPDATE
function editStudent(index) {
    const student = students[index];

    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;

    editIndex = index;
    submitBtn.textContent = "Update Student";
}

// DELETE
function deleteStudent(index) {
    students.splice(index, 1);

    if (editIndex === index) {
        editIndex = -1;
        studentForm.reset();
        submitBtn.textContent = "Add Student";
    } else if (editIndex > index) {
        editIndex--;
    }

    saveData();
    displayStudents();
}

// SAVE DATA
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// INITIAL DISPLAY
displayStudents();
