//Part B – Understanding Return

//Q5. Return a Number

function getnumber(z){
    return z
}

console.log(getnumber("100"))

//Q6. Add Two Numbers Using Return



function addnumbers(a,b){
    return  a + b
}
addresult=addnumbers(2,5)
console.log(addresult)

// yaha pe input ke badala prompt use hota hai and intg ke badla number.

// Python	JavaScript
// input()	prompt()
// print()	console.log()
// int()	Number()
// float()	Number()

//----------------------------------------------------


//Q7. Multiply Two Numbers


 function Multiplynumbers(a,b){
    return a*b
}
console.log(Multiplynumbers(12,23))

//Q8. Return a Student's Name

function getstudentname(stuname){
    return stuname
}

console.log(getstudentname("rahul"))

//------------------------------------------------

//Part C – Understanding Function Behaviour

//Q9. Difference Between console.log() and return
function showmessage(){
   console.log("hello javascript")
}

showmessage()


let res1=function getmessage(){
    return "hello javascript"
}
getresult = res1()

console.log(getresult)


let result1 = showmessage();
let result2 = res1();

console.log(result1);
console.log(result2);

//Q10. Function with a Condition

 function checkage(age){
    if (age>18){
        return "Eligible to Vote"
    }
    else{
        return  "Not Eligible to Vote"
    }
}

console.log(checkage(30))
console.log(checkage(12))

//---------------------------------------------

//Part D – Arrow Functions

//Q11. Create an Arrow Function

let greet=() => {
    console.log("hello students")

}
greet()


//Q12. Arrow Function with Return

let subtract=(m,n) => {
    return m+n
}
console.log(subtract(12,12))
 
   



