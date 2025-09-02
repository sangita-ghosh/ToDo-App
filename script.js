const titleText=document.getElementById('title-text');
const contentText=document.getElementById('content-text');
const createBtn=document.getElementById('createBtn');
const clearBtn=document.getElementById('clearBtn');
const container=document.getElementById('contents');
const main=document.querySelector('.main');

let todos=JSON.parse(localStorage.getItem("todos1")) || [];

function renderTodos(){
    todos=JSON.parse(localStorage.getItem("todos1")) || [];
    if(todos.length!=0){
        main.style.display="block";
    }else{
        main.style.display="none";
    }
    container.innerHTML=""
    todos.forEach((todo, index) =>{
        const listDiv=document.createElement('div')
        listDiv.className="list"
        listDiv.style.width="100%"
        listDiv.style.marginLeft="2rem"
        listDiv.style.marginRight="2rem"

        const box=document.createElement('input')
        box.type="checkBox"
        box.className="check";
        box.style.marginLeft="0.5rem"
        box.style.height="1.5rem"
        box.style.width="1.5rem"

        const innerDiv=document.createElement('div')
        const h2=document.createElement('h2')
        h2.innerText=todo.title;
        h2.style.fontFamily="arial"
        h2.style.fontSize="1.5rem";

        const para=document.createElement('p')
        para.id="val"
        para.style.fontFamily="arial"
        para.innerText=todo.content;

        const deleteBtn=document.createElement('Button')
        deleteBtn.addEventListener('click',(e)=>{
            e.preventDefault;
            todos.splice(index, 1)
            saveTodos();
            renderTodos();
        })
        deleteBtn.innerText="Delete"
        deleteBtn.className="delete"

        if(todo.active){
            h2.style.textDecoration="line-Through"
            h2.style.textDecorationColor="red"
            box.style.accentColor="green"
            box.checked=true
        }
        box.addEventListener('change',()=>{
            todos[index].active=box.checked
            saveTodos()
            renderTodos()
        })

        if(todo.active){
            para.style.color="#d1cbcb"
        }

        innerDiv.appendChild(h2)
        innerDiv.appendChild(para)

        listDiv.appendChild(box)
        listDiv.appendChild(innerDiv)
        listDiv.appendChild(deleteBtn)

        container.appendChild(listDiv)
    })
}

function saveTodos(){
    localStorage.setItem("todos1",JSON.stringify(todos));
}

createBtn.addEventListener('click',(e)=>{
    e.preventDefault;
    const title=titleText.value.trim();
    if(!title){
        alert("Please enter the input field.");
        return;
    }
    const content=contentText.value.trim();
    if(!content){
        alert("Please enter the input field.");
        return;
    }
    const newTodo={
        title,
        content,
        key:todos.length,
        active:false
    }
    todos.push(newTodo);
    saveTodos();
    renderTodos();
    titleText.value=""
    contentText.value=""
})

clearBtn.addEventListener('click',(e)=>{
    e.preventDefault;
    localStorage.removeItem("todos1")
    renderTodos();
})
renderTodos()