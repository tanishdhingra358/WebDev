//print hello
//wait 5 sec
//print world

function waitAsec(){
    let t1=new Date().getTime();
    while (new Date().getTime()<t1+1000){}//don't need to put anything in while body
}

function waitNsec(n){
    for(let i=0;i<n;i++){
        waitAsec();
    }
}


console.log("Hello");
waitNsec(20);
console.log("World");