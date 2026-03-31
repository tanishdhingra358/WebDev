let arr=[1,10,0,2,4,23]

//string sort, sorts lexiographically
arr.sort();
console.log(arr);

//to sort numerically
arr.sort((a,b)=>{
    return a-b;//b-a for decreasing
})
console.log(arr);