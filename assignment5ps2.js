
function saveName() {
    let name = document.getElementById("studentName").value;

    localStorage.setItem("studentName", name);

    document.getElementById("message").innerText =
        "Student name saved successfully!";
}


function displayName() {
    let name = localStorage.getItem("studentName");

    if (name) {
        document.getElementById("result").innerText = name;
    } else {
        document.getElementById("result").innerText =
            "No student name found.";
    }
}

function saveEmail() {
    let email = document.getElementById("email").value;

    localStorage.setItem("studentEmail", email);

    let savedEmail = localStorage.getItem("studentEmail");

    document.getElementById("result").innerText =
        "Saved Email: " + savedEmail;
}



// Store username
localStorage.setItem("username", "Ayush");

function displayUsername() {
    let username = localStorage.getItem("username");

    if (username) {
        document.getElementById("result").innerText =
            "Username: " + username;
    } else {
        document.getElementById("result").innerText =
            "No username found.";
    }
}

function removeUsername() {
    localStorage.removeItem("username");

    document.getElementById("result").innerText =
        "Username removed successfully.";
}

function saveCity() {
    let cityName = document.getElementById("city").value;

    localStorage.setItem("city", cityName);

    alert("City saved successfully!");
}

function displayCity() {
    let cityName = localStorage.getItem("city");

    if (cityName) {
        document.getElementById("result").innerText =
            "City Name: " + cityName;
    } else {
        document.getElementById("result").innerText =
            "No city found.";
    }
}
