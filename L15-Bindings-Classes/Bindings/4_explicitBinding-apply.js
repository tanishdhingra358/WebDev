function hello(name, age){
    console.log(this, `Name : ${name}, Age : ${age}`)
    //we use bactic(below esc)(``) to print variables too in js, variables will go bw ${var}
}

let obj1={a:1};
let obj2={b:2};

//apply
//function_name.apply(context, arguments[] passes as an array)


hello.apply(obj1,["Tanish",18])//isme bas arguments as array pass hongi nothing else
hello.apply(obj2,["Yash",16])
