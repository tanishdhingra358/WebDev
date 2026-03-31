console.log(helloWorld);

var helloWorld = function () {//function is in var so it'll just get initialised at top, function will remain here only
    console.log("Hello world");
}

console.log(helloWorld);


console.log("Say Hello before function calling", sayHello);

function sayHello() {
    console.log("Hello");
}

console.log("Say Hello Funcn after function calling", sayHello);