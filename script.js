// Get students from localStorage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Get HTML elements
const studentForm = document.getElementById("formId");
const studentTable = document.getElementById("StudentTable");

// Form submit
studentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const rollNo = document.getElementById("rollNo").value;
    const course = document.getElementById("course").value;
    const email = document.getElementById("email").value;

    const student = { name, rollNo, course, email };

    students.push(student);
    localStorage.setItem("students", JSON.stringify(students));

    studentForm.reset();
    displayStudents();
});

// Display students
function displayStudents() {
    studentTable.innerHTML = "";

    students.forEach((student, index) => {
        studentTable.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.rollNo}</td>
            <td>${student.course}</td>
            <td>${student.email}</td>
            <td>
                <button onclick="editStudent(${index})">Edit</button>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>`;
    });
}

// Delete student
function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

// Edit student
function editStudent(index) {
    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("rollNo").value = student.rollNo;
    document.getElementById("course").value = student.course;
    document.getElementById("email").value = student.email;

    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
}

// Load data on page load
displayStudents();
