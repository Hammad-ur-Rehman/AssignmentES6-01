
var a = "Hammad";

var a = "Ebad";

console.log(a);


function abc(){

     var a = "Hammad";

     var a = "Ebad";

     console.log(a);


}

abc();

// Example 1: No redeclaration
let city = "Karachi";

city = "Lahore"; 
console.log(city);

// Example 2: Block scope
function testLet() {
    let a = 10;
    if (true) {
        let a = 20; 
        console.log("Inside if:", a); 
    }
    console.log("Outside if:", a); 
}
testLet();


try {
    console.log(num); 
    let num = 30;
} catch (e) {
    console.log("Error:", e.message);
}


for (let i = 0; i < 3; i++) {
    console.log("Loop i:", i);
}


function myFunc() {
    let message = "Hello";
    console.log(message);
}
myFunc();




// Example 1: Must initialize
const country = "Pakistan";
// const country; // ❌ Error: Missing initializer
console.log(country);


const pi = 3.14;


function testConst() {
    const val = 100;
    if (true) {
        const val = 200;
        console.log("Inside if:", val); 
    }
    console.log("Outside if:", val); 
}
testConst();

// Example 4: With array
const fruits = ["Apple", "Banana"];
fruits.push("Mango"); 
console.log(fruits);



const person = { name: "Ali", age: 20 };
person.age = 21; 
console.log(person);

