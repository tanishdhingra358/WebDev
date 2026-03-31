function createCounter(){
    let cnt=0;

    function increment(){
        cnt++;
        return cnt;
    }
    function decrement(){
        cnt--;
        return cnt;
    }
    function count(){
        return cnt;
    }
    return {
        increment,decrement,count
    }
}

let counter=createCounter();

counter.increment();
counter.increment();
counter.increment();
console.log(counter.count());
counter.decrement();
console.log(counter.count());