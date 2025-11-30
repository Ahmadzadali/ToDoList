const body = document.body
const Todolist = document.createElement("ol")
Todolist.id = "Todolist"


const title = document.createElement("h1")
title.innerText="To Do List"
body.append(title)

const Todoform =document.createElement("form")
Todoform.id="Todoform"


const Todoinput = document.createElement("input")
Todoinput.id = "Todoinput"
Todoinput.type = "text"
Todoinput.minLength= 3
Todoinput.maxLength=256
Todoinput.placeholder="Enter your list"

const Todobutton = document.createElement("button")
Todobutton.id="Todobutton"
Todobutton.type = "submit"
Todobutton.innerText="Add Task"



Todoform.append(Todoinput,Todobutton)
body.append(Todolist,Todoform)




Todoform.addEventListener("submit",function(e){
    e.preventDefault()
    if(Todoinput.value.length>=3 && Todoinput.value.length<=256)
    {
        let isExist = IsExistTodo(Todoinput.value)
        if(isExist){
            alert("This To do is already exist")
            return;
        }
        let listitem=document.createElement("li")
        let checkboxtext = document.createElement("span")
        checkboxtext.innerText=Todoinput.value
        let checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.addEventListener("change",function(e){
            checkboxtext.classList.toggle("changed")
        })
        

        let deletebutton = document.createElement("button")
        deletebutton.innerText = "Delete"

        deletebutton.addEventListener("click",function(e){
            listitem.remove()
        })

        listitem.append(checkbox)
        listitem.append(checkboxtext)
        listitem.append(deletebutton)
        Todolist.append(listitem)
        Todoform.reset()
    }
})

function IsExistTodo(todo){
    const Todoitems = Todolist.querySelectorAll("li span")
    for(let t of Todoitems){
        if(t.innerText==Todoinput.value){
            return true
        }
    }
    return false
}