let h1 = document.querySelector('h1')
h1.addEventListener('mouseenter',()=>{
    console.log("Mouse Entered")
})

h1.addEventListener('mouseleave',()=>{
    console.log("Mouse Left")
})

h1.addEventListener('mousedown',()=>{
    console.log("Mouse Pressed")
})

h1.addEventListener('mouseup',()=>{
    console.log("Mouse Pressed and Released")
})