let h1 = document.querySelector('h1')

h1.onclick = ()=>{
    alert("Mereko Kyu Dabaya")
}
h1.onclick = ()=>{
    alert(" Ye baad wala chalega")
}

console.log(h1)

h1.addEventListener('click',()=>{
    alert("Why you pressing me bbg?")
})
// h1.addEventListener('click',()=>{
//     alert("Ye baad waala chalega")
// })


let btn = document.querySelector('#btn')
btn.addEventListener('click',()=>{
    // document.querySelector('body').classList.toggle('theme');
    console.log("I am first handler")
})
btn.addEventListener('dblclick',()=>{
    console.log("I am second  handler")
})

