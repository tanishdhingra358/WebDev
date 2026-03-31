function hello(name, age){//this function isn't inside any object so it's under global scope/object
    console.log(this, `Name : ${name}, Age : ${age}`)
    //we use bactic(below esc)(``) to print variables too in js, variables will go bw ${var}
}

let obj1={a:1};
let obj2={b:2};

//call
//function_name.call(context, arguments)
// hello();  ye global object refer krdega
// hello.call(obj1)//is se this ka context change kar skte hai, like this kis objext ko refer krega
// hello.call(obj2)

hello.call(obj1,"Tanish",18)//can add arguments too
hello.call(obj2,"Yash",16)
hello("just",18)