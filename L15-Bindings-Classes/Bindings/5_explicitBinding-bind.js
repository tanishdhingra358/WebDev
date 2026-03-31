function hello(name, age){
    console.log(this, `Name : ${name}, Age : ${age}`)
    //we use bactic(below esc)(``) to print variables too in js, variables will go bw ${var}
}

let obj1={a:1};
let obj2={b:2};

//bind
//function_name.bind(context, arguments)


let fun=hello.bind(obj1,"Tanish",18)
let fun1=hello.bind(obj2,"Yash",17)

//bind immediately call nhi krega instead it returns a function
// which can be called later on pointing to the object provided by the user itself

fun();
fun1();

let fun2=hello.bind(obj1,"Rohit");
fun2(20);//aise half argument baad me bhi send kar skte hai

let fun3=hello.bind(obj1);
fun3("Virat",222);