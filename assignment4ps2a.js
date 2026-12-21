//Part A – Function Declaration and Calling

//Q1. Create Your First Function

 function greet(){
    console.log("Hello Students")
}
greet()

//Q2. Call a Function Multiple Times

function welcome(){
    console.log("Welcome to javascript")
}
welcome()
welcome()
//Q3. Function with One Parameter

function greetstudent(x){
    console.log("Welcome"+ x)
}
greetstudent(" Rahul")
greetstudent(" Priya")

//Q4. Function with Two Parameters

//  let y=function studentdetails(Name,Age){
                                                    //eese bbi krenge tho output same aayega
//     console.log("Student Name : " + Name)
//      console.log("Student Age : " + Age)
// }
// y("Rahul", 20 )


function studentdetails(Name,Age){
    console.log("Student Name : " + Name)
     console.log("Student Age : " + Age)
}
studentdetails("Rahul", 20 )



