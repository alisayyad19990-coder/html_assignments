// Create a Promise
function myPromise() {
    return new Promise((resolve, reject) => {
        resolve("Hello Students");
    });
}

myPromise().then((message) => {
    console.log(message);
});

// Q2. Resolve and Reject
let x = 10;

let promise2 = new Promise((resolve, reject) => {
    if (x === 10) {
        resolve("Success");
    } else {
        reject("Something went wrong");
    }
});

promise2
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });


// Q3. Check Age
function checkAge(age) {
    return new Promise((resolve, reject) => {
        if (age >= 18) {
            resolve("You can vote");
        } else {
            reject("You cannot vote");
        }
    });
}

checkAge(20)
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });


// Q4. Promise with Addition

function addNumbers(a, b) {
    return new Promise((resolve, reject) => {
        let sum = a + b;
        resolve(sum);
    });
}

addNumbers(10, 20).then((result) => {
    console.log("Sum:", result);
});


//  Q5. Create an Async Function

async function greet() {
    return "Welcome to JavaScript";
}

greet().then((message) => {
    console.log(message);
});

// Q6. Use Async and Await

function getData() {
    return new Promise((resolve, reject) => {
        resolve("Data received successfully");
    });
}

async function displayData() {
    let result = await getData();
    console.log(result);
}

displayData();

// Q7. Addition Using Async/Await

function calculateSum(a, b) {
    return new Promise((resolve, reject) => {
        let sum = a + b;
        resolve(sum);
    });
}

async function displaySum() {
    let result = await calculateSum(15, 25);
    console.log("Sum:", result);
}

displaySum();

// Q8. Handle Errors Using Try and Catch

function checkResult(marks) {
    return new Promise((resolve, reject) => {
        if (marks >= 40) {
            resolve("Pass");
        } else {
            reject("Fail");
        }
    });
}

async function displayResult() {
    try {
        let result = await checkResult(75);
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

displayResult();
