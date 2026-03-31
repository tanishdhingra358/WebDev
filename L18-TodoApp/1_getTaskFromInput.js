let input = document.querySelector('input');
let button = document.querySelector('button');

button.addEventListener('click',()=>{
    let inputData=input.value.trim()//trim function removes aage peeche ke spaces
    input.value="";//to clear input box
    if(inputData){
        console.log(inputData)
    }
})