let input = document.querySelector('input');
let button = document.querySelector('button');
//select tasklist
let taskList=document.querySelector('ul')

function addToTaskList(inputData){
        /*let li = document.createElement('li')
        console.log(li);
        li.innerText=inputData;
        let buttons = ['⬆️','⬇️','❌','🔄️']
        for(let i=0;i<buttons.length;i++){
            const elem = buttons[i];
            // console.log(elem);
            btn=document.createElement(`button`)
            btn.innerText=elem;
            console.log(btn)
        }*/
        // 1. Create li item
        let li = document.createElement('li');
        // 2. Add inputData to li item
        li.innerText = inputData;
        // 3. Create ↓, ↑, ❌, 📝 : Total 4 buttons
        let btn1 = document.createElement('button');
        btn1.innerText = '↓';
        btn1.classList.add('decrease-priority')
        let btn2 = document.createElement('button');
        btn2.innerText = '↑';
        btn2.classList.add('increase-priority')
        let btn3 = document.createElement('button');
        btn3.innerText = '❌';
        btn3.classList.add('delete-task')
        let btn4 = document.createElement('button');
        btn4.innerText = '📝';
        btn4.classList.add('update-task')
        // 4. Append all buttons as children of li
        li.appendChild(btn1);
        li.appendChild(btn2);
        li.appendChild(btn3);
        li.appendChild(btn4);
        // console.log(li)
        
        // 5. Append this li to taskList
        taskList.appendChild(li);//ul hai tasklist
}

//this will store all todos of user
let todos = [
    {task:'something',id:1},
    {task:'another',id:2}
];
let currentId=todos.length+1;
class Todo{
    static addTask(name,initialLoading=false){
        // 1. Create li item
        let li = document.createElement('li');
        // 2. Add inputData to li item
        li.innerText = inputData;
        // 3. Create ↓, ↑, ❌, 📝 : Total 4 buttons
        let btn1 = document.createElement('button');
        btn1.innerText = '↓';
        btn1.classList.add('decrease-priority')
        let btn2 = document.createElement('button');
        btn2.innerText = '↑';
        btn2.classList.add('increase-priority')
        let btn3 = document.createElement('button');
        btn3.innerText = '❌';
        btn3.classList.add('delete-task')
        let btn4 = document.createElement('button');
        btn4.innerText = '📝';
        btn4.classList.add('update-task')
        // 4. Append all buttons as children of li
        li.appendChild(btn1);
        li.appendChild(btn2);
        li.appendChild(btn3);
        li.appendChild(btn4);
        // console.log(li)

        //------------Adding task to TODOS ---------------
        if(initialLoading==false){//agar initially load kar rhe hai todos array se toh vo true hai and this won't run in order to avoid duplicacy
            todos.push({
                task:name,
                id:currentId++
            });

        }
        
        

        console.log(todos);
        
        // 5. Append this li to taskList
        taskList.appendChild(li);//ul hai tasklist
    }

    //if todos array me already kuch hai toh we load it on page
    static refreshTodos(){
        for(let i=0;i<todos.length;i++){
            this.addTask(todos[i].task,true)
        }
    }
}

Todo.refreshTodos();   

button.addEventListener('click',()=>{
    let inputData=input.value.trim()//trim function removes aage peeche ke spaces
    input.value="";//to clear input box
    if(inputData){ 
        // addToTaskList(inputData);
        Todo.addTask(inputData);
    }
})