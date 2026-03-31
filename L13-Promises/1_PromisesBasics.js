function fulfilledHandler(){
    console.log("Promis Fulfilled");
}

function rejectedHandler(){
    console.log("Promise Rejected")
}

let p = new Promise((res,rej)=> {//this function syntax is doubted so revise
    let kyaPromisePuraHua=false;

    if(kyaPromisePuraHua) res();
    else rej();

})
//now lets map res-> fulfillHandler and rej->rejectedHandler
/*
p.then(pooreHoneparJoFxnChalega,RejectHoneParJoFxnChalega)
or
  p
   .then(pooreHoneparJoFxnChalega)
   .catch(RejectHoneParJoFxnChalega)
*/

p.then(fulfilledHandler).catch(rejectedHandler)
//or p.then(fulfilledHandler,rejectedHandler)