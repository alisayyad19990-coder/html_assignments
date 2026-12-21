
let fruits=[
    "Apple" , "Banana" ,"Orange" ,"Mango" ,"Pineapple" ,"Grapes" ,"Straberry" ,"Watermelon" 
    ,"Peach" ,"Kiwi"]

console.log(fruits)


 let ff = fruits.splice(6,4)                // means from 6 SE  4 remove last four items 

console.log(ff)

fruits.splice(0,0,"Straberry" ,"Watermelon","Peach" ,"Kiwi") //array.splice(start, deleteCount, item1, item2);
console.log(fruits)

let x = function rearrangeFruits(fruits) {
    return fruits;
};

console.log(x(fruits));

