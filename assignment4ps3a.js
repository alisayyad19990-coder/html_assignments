//Part A – Creating and Accessing Objects

//Q1. Create a Student Object

let student={
    name:"Rahul",
    age: 20,
    course: "JavaScript",
    marks: 85
}
console.log(student)

//----------------------------------------------

//yek tho ye trika hai fxn bala object ka

// let x=function student(name,age,course,marks){

//     return {name,age,course,marks }       
// }

// let data=x("rahul",20,"javascript",65)

// console.log(data)

 //if you want object in output then use return 
 //{} return ke baad curli bracket mein likho.

 //------------------------------------------------
 //Q2. Access Object Properties

console.log(student.name)
console.log(student.age)
console.log(student.course)
console.log(student.marks)

//Q3. Access Properties Using Bracket Notation

const employee = {
    name: "Amit",
    age: 25,
    department: "IT",
    salary: 35000
};

console.log(employee["name"])
console.log(employee["age"])
console.log(employee["department"])
console.log(employee["salary"])

// bracket notation mtlb [""] 
// square bracket ke andar.

//Q4. Create a Product Object

let product={
productName: "Laptop",
brand: "Dell",
price: 55000,
stock: 10

}
console.log(product)
