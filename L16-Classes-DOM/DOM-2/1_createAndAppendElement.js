let li = document.createElement('li');

li.innerText = 'Avatar';
li.classList.add('movie');

console.log(li);

let movieList=document.querySelector('.movieList')
console.log(movieList)
movieList.appendChild(li)