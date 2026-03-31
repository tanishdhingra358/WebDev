function Person() {

}

function Student() {

}
// Now they will be considered as constructor functions: Matlab isse hum objects
// banaenge ab
function Teacher() {

}
let s = new Student(); // is tarah se hum create karte hai apne objects ko
// This new keyword simply means that we are using Student function as constructor
// function, this means yeh function objects create karega like 
// Number, String, Function, Object, Boolean primitives ki tarah
console.log(s)
console.log(typeof(s)) // object dega output
console.log(s.__proto__.__proto__ == Object.prototype)

