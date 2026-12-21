//Part B – Adding, Updating and Deleting Properties

//Q5. Add New Properties

const student = {
    name: "Priya",
    age: 21
};
student.course= "Python"
student.marks=90,
student.city= "Mumbai"

console.log(student)

//Q6. Update Object Properties

const car = {
    brand: "Honda",
    model: "City",
    color: "White",
    price: 1200000
};

car.color="orange"
car.price=1300000,
car.model="Amaze",
car.brand="MUSTANG"

console.log(car)

//Q7. Delete Object Properties
const user = {
    name: "Rahul",
    age: 22,
    email: "rahul@gmail.com",
    password: "rahul123"
};

delete user.password

console.log(user)

//--------------------------------------------------------------------

//Part C – Object Properties

//Q8. Check Whether a Property Exists

const mobile = {
    brand: "Samsung",
    model: "S24",
    price: 75000
};

//using the (IN) operator 
// Checking property existence in an object.

console.log("brand" in mobile)
console.log("camera" in mobile)
console.log("price" in mobile)

//Q9. Display All Object Keys

const book = {
    title: "JavaScript Basics",
    author: "John",
    price: 500,
    pages: 250
};

console.log(Object.keys(book))

//Q10. Display All Object Values

console.log(Object.values(book))

//Q11. Display Object Entries

console.log(Object.entries(book))

//---------------------------------------------------------------

//Part D – Object Methods

//Q12. Create a Calculator Object

// yaha pe object fxn bala chaiye ku ki return use krna hai.

let Calculator={
    num1: 20,
    num2: 10,

    add: function(){
        return this.num1+this.num2   
    },
     sub: function(){
        return this.num1-this.num2   
    } ,
    multi: function(){
        return this.num1*this.num2   
    },
     divide: function(){
        return this.num1/this.num2   
    }
}


console.log(Calculator.add())
console.log(Calculator.sub())
console.log(Calculator.multi())
console.log(Calculator.divide())

//Q13. Student Introduction

// Using introduce() method to display student information.

// 'this' keyword is used to access object properties.


let STUDENT={
 Name: "Rahul",
age : 20,
course: "B.TechCSE",


       introduce() {
        return `Hello, my name is ${this.name}.
I am ${this.age} years old.
I am studying ${this.course}.`;
    }
}
console.log( STUDENT.introduce() )

//---------------------------------------------------------------

//Part E – Nested Objects and Destructuring

//Q14. Create a Nested Object

const collegeStudent = {
    name: "Amit",
    age: 21,
    course: "B.Tech",
    address: {
        city: "Mumbai",
        state: "Maharashtra",
        pincode: 410210
    }
};

console.log(collegeStudent.name)
console.log(collegeStudent.address.city)
console.log(collegeStudent.address.state)
console.log(collegeStudent.address.pincode)

//Q15. Object Destructuring

// nhi aata






