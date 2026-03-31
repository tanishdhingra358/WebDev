let p = new Promise((res,rej)=>{
    res();
})

p  
    .then(()=>{
        console.log("Poora Hua")
        return 2;//promise always returns a promise
    })
    .then((data)=>{
        console.log("First Promise returned",data)
        return data*2;
    })
    .then((data)=>{
        console.log("Second Promise returned",data)
        return data*2;
    })
    .then((data)=>{
        console.log("Third Promise returned",data)
        return data*2;
    })
    .catch(()=>{
        console.log("Fail Ho Gya")
    })