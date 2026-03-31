let input = document.querySelector('#input')

input.addEventListener('keypress', (ev)=>{
    console.log(ev.key)
    if(ev.key=='z'){
        console.log("yayyyyyyyyyy")
    }
})

let showKeys = document.querySelector('.showKeys');
input.addEventListener('keypress',(ev)=>{
    console.log(ev.key)
    showKeys.innerText+= ev.key
})