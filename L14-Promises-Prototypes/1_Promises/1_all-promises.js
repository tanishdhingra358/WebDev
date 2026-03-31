function sortArray1(a){
    return new Promise((res,rej)=>{
        setTimeout(()=>{
            a.sort((a,b)=>a-b);
            res(a);
        },3000)
         
    })

}

function sortArray2(a){
    return new Promise((res,rej)=>{
        setTimeout(()=>{
            a.sort((a,b)=>a-b);
            res(a);
        },1000)
    })
}

//get both sorted arrays and then provide the combined result

let arr1=[4,3,5,8,7]
let arr2=[1,2,6,9,10]

Promise.all([sortArray1(arr1),sortArray2(arr2)]).then((data)=>{
    console.log(data);//shows the data stored
    // let newarr=[...data[0],...data[1]]//spreads it out
    let newArr=[]
    for(let e of data[0]) console.log(e);//aise single elements bhi new arr me daalke merge kr sakte hai
    for(let e of data[1]) console.log(e);//clg(e) ki jagah we'll put newArr.push(e);
    // console.log(newarr)
})