let p = new Promise((res,rej)=>{
    res();
})

p1 = p.then(()=>{
    console.log("Promise Poora Hua")

    return new Promise((res,rej)=>{
        res(2);
    })
})

let p1 = new Promise((res,rej)=>{
    res(2);
})

p1.then((data)=>{
    })
    .catch()


//basically prev promise chaining file ki functioning samjhayi hai