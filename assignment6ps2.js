// Replace this URL with your MockAPI endpoint
const API_URL = "https://6b09c2e16a4ecd58b007ebc1.mockapi.io/students";

// DOM Elements
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const searchInput = document.getElementById("searchInput");
const courseFilter = document.getElementById("courseFilter");
const sortAge = document.getElementById("sortAge");

const totalStudents = document.getElementById("totalStudents");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

// Store students
let students = [];
let editId = null;


// 1. GET - Fetch All Students
async function fetchStudents() {

    loading.style.display = "block";
    loading.innerText = "Loading students...";

    error.innerText = "";

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch students");
        }

        students = await response.json();

        renderStudents();

    } catch (err) {

        error.innerText = err.message;

    } finally {

        loading.style.display = "none";
    }
}


// 2. DISPLAY STUDENTS
function renderStudents() {

    studentList.innerHTML = "";

    let filteredStudents = [...students];

    // Search by Name or Course
    const searchValue = searchInput.value.toLowerCase();

    filteredStudents = filteredStudents.filter(student => {

        return student.name.toLowerCase().includes(searchValue) ||
               student.course.toLowerCase().includes(searchValue);

    });

    // Filter by Course
    const selectedCourse = courseFilter.value;

    if (selectedCourse) {

        filteredStudents = filteredStudents.filter(student =>
            student.course === selectedCourse
        );

    }

    // Sort by Age
    if (sortAge.value === "asc") {

        filteredStudents.sort((a, b) => a.age - b.age);

    } else if (sortAge.value === "desc") {

        filteredStudents.sort((a, b) => b.age - a.age);

    }

    // Update Total Students
    totalStudents.innerText = students.length;

    updateCourseFilter();

    // No Students Found
    if (filteredStudents.length === 0) {

        studentList.innerHTML = "<p>No students found!</p>";
        return;

    }

    // Create Student Cards
    filteredStudents.forEach(student => {

        const card = document.createElement("div");

        card.className = "student-card";

        const heading = document.createElement("h3");
        heading.textContent = student.name;

        const id = document.createElement("p");
        id.textContent = "ID: " + student.id;

        const email = document.createElement("p");
        email.textContent = "Email: " + student.email;

        const course = document.createElement("p");
        course.textContent = "Course: " + student.course;

        const age = document.createElement("p");
        age.textContent = "Age: " + student.age;

        // Buttons
        const buttons = document.createElement("div");
        buttons.className = "card-buttons";

        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", () => {
            editStudent(student.id);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        buttons.append(editBtn, deleteBtn);

        card.append(heading, id, email, course, age, buttons);

        studentList.appendChild(card);

    });

}


// 3. UPDATE COURSE FILTER
function updateCourseFilter() {

    const currentValue = courseFilter.value;

    const courses = [...new Set(
        students.map(student => student.course)
    )];

    courseFilter.innerHTML = '<option value="">All Courses</option>';

    courses.forEach(course => {

        const option = document.createElement("option");

        option.value = course;
        option.textContent = course;

        courseFilter.appendChild(option);

    });

    courseFilter.value = currentValue;
}


// 4. POST - ADD STUDENT
studentForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value.trim();
    const age = Number(document.getElementById("age").value);

    // Form Validation
    if (!name || !email || !course || !age) {

        alert("Please fill all fields!");
        return;

    }

    if (age < 1 || age > 100) {

        alert("Please enter a valid age!");
        return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        alert("Please enter a valid email!");
        return;

    }

    const studentData = {
        name,
        email,
        course,
        age
    };

    try {

        submitBtn.disabled = true;

        let response;

        if (editId) {

            // PUT - Update Student
            response = await fetch(`${API_URL}/${editId}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(studentData)

            });

        } else {

            // POST - Add Student
            response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(studentData)

            });

        }

        if (!response.ok) {
            throw new Error("Unable to save student");
        }

        resetForm();

        await fetchStudents();

    } catch (err) {

        error.innerText = err.message;

    } finally {

        submitBtn.disabled = false;

    }

});


// 5. DELETE STUDENT
async function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Unable to delete student");
        }

        students = students.filter(student => student.id !== id);

        renderStudents();

    } catch (err) {

        error.innerText = err.message;

    }

}


// 6. EDIT STUDENT
function editStudent(id) {

    const student = students.find(student => student.id === id);

    if (!student) return;

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;
    document.getElementById("age").value = student.age;

    editId = id;

    formTitle.innerText = "Edit Student";
    submitBtn.innerText = "Update Student";
    cancelBtn.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// 7. RESET FORM
function resetForm() {

    studentForm.reset();

    editId = null;

    formTitle.innerText = "Add New Student";
    submitBtn.innerText = "Add Student";
    cancelBtn.hidden = true;

}


// Cancel Edit
cancelBtn.addEventListener("click", resetForm);


// 8. SEARCH STUDENTS
searchInput.addEventListener("input", renderStudents);


// 9. FILTER STUDENTS
courseFilter.addEventListener("change", renderStudents);


// 10. SORT STUDENTS
sortAge.addEventListener("change", renderStudents);


// INITIAL API CALL
fetchStudents();
