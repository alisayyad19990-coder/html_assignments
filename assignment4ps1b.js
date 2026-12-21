//Part A – Basic Array Operations

// 1. Display all student details.

const students = [
    { id: 1, name: "Rahul", age: 20, marks: 85, course: "JavaScript" },
    { id: 2, name: "Priya", age: 21, marks: 72, course: "Python" },
    { id: 3, name: "Amit", age: 19, marks: 91, course: "Java" },
    { id: 4, name: "Sneha", age: 22, marks: 65, course: "JavaScript" },
    { id: 5, name: "Rohan", age: 20, marks: 45, course: "Python" }
];

console.log(students)

//2. Display the total number of students.

console.log(students.length)

//3. Add a new student at the end of the array.

let endpush=students.push( { id: 6, 
    name: "Rohit",
     age: 20, 
     marks: 45,
      course: "Python" 
    } )
    
     console.log(endpush)


//4. Add a new student at the beginning of the array.

let stratunshift=students.unshift({ id: 7, 
    name: "Roko",
     age: 20, 
     marks: 45,
      course: "Python" 
    })
    console.log(stratunshift)

//5. Remove the first student from the array.

let firstarray=students.shift()
   console.log(firstarray)

//6. Remove the last student from the array.

let removepop=students.pop()
   console.log(removepop)

//7. Find the index of a student using the student's name.

let x =  students.findIndex (function hy(element){
    return element.name==="Roko"
})          // .findindex kisi /item ka index (position) find krne ke liye

console.log(x)

//8. Check whether a student named "Amit" exists in the array.

let y= students.some(function u(element){
    return "Amit"===element.name
 })          // .some check krne ke liye ki arrya mein koi 
                // item condition satisfy krne wala exit krta hai ya nhi

console.log(y)


// --------------------------------------------------------------------------------------

//Part B – Using map()

//9. Create a new array containing only student names.

let newarray = students.map ( function(element){
    return element.name
})

console.log(newarray)

//10. Create a new array by adding 5 bonus marks to every student

let addingmarks = students.map(function (element) {
     return element.marks+5 
})
console.log(addingmarks)

//11. Convert all student names into uppercase.

let uppercase= students.map(function(element){
    return element.name.toUpperCase()
})
console.log(uppercase)



//-----------------------------------------------------------------------------------

//Part C – Using filter()

//12. Display students who scored above 80 marks.

let scored= students.filter(function(element){
    if (element > 80){
    return element
}

})
console.log(scored)

//13. Display students who failed (marks below 50).


let Failed= students.filter(function(element){
    if (element.marks < 50){
    return element
    }

})
console.log(Failed)

//14. Display students enrolled in the JavaScript course.

let enrolled= students.filter(function(element){
    if (element.course==="JavaScript"){
    return element
    }

})
console.log(enrolled)




//---------------------------------------------------------------------------------

//Part D – Using find()

//15. Find the first student whose marks are greater than 90.

let marks= students.find(function(element){
    if (element.marks>90){
    return element
    }
})
console.log(marks)

//16. Find the student whose ID is 3.

let Id = students.filter(function(element){
    if (element.id===3){
        return element
    }
})
console.log(Id)




//-----------------------------------------------------------------

//Part E – Using reduce()

//17. Calculate the total marks of all students.

let totalmarks = students.reduce(function(previous,current){
             return (previous+current.marks)
},0)
console.log(totalmarks)

//18. Calculate the average marks of all students.

let averagemarks = students.reduce(function(previous,current){
       return (previous+current.marks) 
},0)
console.log(averagemarks/5)

//19. Find the highest marks scored.
 
let highestmarks = students.reduce(function(previous,current){
    if (current.marks > previous.marks){
            return current
    }

    else {
            return previous
    }
})
console.log(highestmarks)

//20. Find the lowest marks scored.

let lowestmarks = students.reduce(function(previous,current){
    if (current.marks<previous.marks){
        return current
    }
    else{
        return previous
    }
})
console.log(lowestmarks)


//------------------------------------------------------------------

//Part F – Using some() and every()

//21. Check whether at least one student scored above 90.

let scoredabove = students.some(function(element){
    if (element.marks>90){
        return element.marks
    }

})
console.log(scoredabove)

//22. Check whether all students passed (marks greater than or equal to 35).

let passed = students.every(function(element){
    if (element.marks>=35){
        return element
    }
})
console.log(passed)



//-------------------------------------------------------------------

//Part G – Using sort()

//23. Sort students by marks in ascending order.

// a-b for ascending oder

let result= students.sort(function ass(a,b){ 
         
    return (a.marks-b.marks)


})
console.log(result)

         


//24. Sort students by marks in descending order.

//b-a for descending oder

let result1= students.sort(function ass(a,b){ 
         
    return (b.marks-a.marks)


})
console.log(result1)

//25. Sort students alphabetically by name.


//---------------------------------------------------------------------

//Part H – Using slice() and splice()

//26. Display the first three students using slice()

let display = function slice(){         // we write slice like this.
    return students.slice(0,3)
}
console.log(display())


//27. Remove one student from the middle of the array using splice().

let remove=(function splice(){
    return students.splice(2,1)
})
console.log(remove())

//28. Insert a new student at the second position using splice().

    //.splice(start, deleteCount, item1, item2, ...)

let second  =(function splice(){
    return students.splice(1,0,  { id: 2, name: "hurrey", age: 21, marks: 72, course: "Python" },)
})
console.log(second())
console.log(students)


//------------------------------------------------------------------

//Part I – Challenge Tasks.

//29. Find the topper of the class.

let topper = students.reduce(function(previous,current){
    if (current.marks>previous.marks){

        return current
    }
    else{
        return previous
    }

})
console.log(topper)

//30. Calculate the average age of students.

let avgage= students.reduce(function(previous,current){
    return (previous+current.age)

},0)
console.log(avgage/5)
    
//31. Count the number of students enrolled in each course.

let count = students.reduce(function(previous,current){
    if (current.course==="Python"){

        return previous + 1   // If Python, increase count by 1
    }                   
      return previous        // If not Python, keep the previous count unchanged
},0)

console.log(count)

//32. Display only the names of students who scored more than the average marks.

let avgscored= students.reduce(function(previous,current){
       return (previous+current.marks)
        

},0)

let stuname= students.filter(function(element){
    return (element.marks> avgscored /5)
}).map(function(element){
    return element.name
})
console.log(avgscored/5)
console.log(stuname)

//33. Create a new array containing only the names and courses of students.

let New = students.map(function(element){
       return [element.name ,element.course]
})
console.log(New)

//34. Reverse the student array.

 let re= students.reverse()
  console.log(re)

//35. Join all student names into a single string separated by commas.

let single= students.map(function(element){
    return element.name
}).join(",")
console.log(single)

//36. Remove duplicate course names and display only unique courses.

//37. Display students whose names start with the letter "R".

let r= students.filter(function(element){
    if (element.name.startsWith("R")        // .startwith with for checking the codition that name start with R or not.
    ) 
      {return element.name
             }
})
console.log(r)

//38. Generate a student report containing:

//1. Total number of students

let totalstu = students.reduce(function(previous,current){
         return previous+1
},0)

console.log(totalstu)

//2. Number of passed students

let passedstu = students.reduce(function(previous,current){
    if(current.marks>49){
        return previous+1
    }
    return previous
},0)

console.log(passedstu)


//3. Number of failed students

let failedstu = students.reduce(function(previous,current){
    if(current.marks<49){
        return previous+1
    }
    return previous
    
},0)
console.log(failedstu)

//4. Highest marks

let high = students.reduce(function(previous, current) {

    if (current.marks > previous) {
        return current.marks;
    } else {
        return previous;
    }

},0);

console.log(high)

//5. Lowest marks

let hight = students.reduce(function(previous,current){
    if (current.marks<previous){
        return current.marks
    }
    else{
        return previous
    }
},100)
console.log(hight)

//6. Average marks

let avgt = students.reduce(function(previous,current){
    return (previous+current.marks)
},0)
console.log(avgt/5)
console.log(students)

//7. Topper's name

let toppername = students.reduce(function(previous,current){
    if (current.marks>previous.marks){
        return current
    }
    else {
        return previous 
    }
})

console.log(toppername.name)
