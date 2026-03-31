function hello(){
    console.log(this);

    let innerFun=()=>{
        console.log("Inner Fun ",this);
    }
    innerFun();
}

let obj={a:1};
hello.call(obj);

//OUTPUT
//{a:1}
//{a:1}