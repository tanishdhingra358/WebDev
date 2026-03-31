function fibonacci(n) {
    if(n==0 ) return n;
    if(n==1 || n==2) return 1;
    let a=0,b=1,c;

    for(let i=0;i<n-1;i++){
        c=a+b;
        a=b;
        b=c;
    }
    return c;

}


function memoize(fn) {
    let cache = {};

    return function (n) {
        if (cache[n]) {
            console.log("Returning the answer of", n, "from cache");
            return cache[n];
        }
        console.log("Calculating the answer for", n);
        let ans = fn(n);
        return cache[n] = ans;
    }
}


let myFibo = memoize(fibonacci);

console.log(myFibo(4));
console.log(myFibo(4));
console.log(myFibo(4));