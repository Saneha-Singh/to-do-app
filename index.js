const input = document.getElementById("input");
const taskList = document.getElementById("taskList");

function addTask(){
    const li = document.createElement("li");
    const delbtn = document.createElement("button");

    const task = input.value ;
    delbtn.textContent = "Delete";
    delbtn.classList.add("delbtn");
    li.classList.add("li")


    if(task.trim()===""){
        return;
    }

    li.textContent = task;
    li.append(delbtn);

    taskList.appendChild(li);

    input.value = "";

    // delbtn.style.backgroundColor = "red";

    delbtn.addEventListener("click",function(){
        taskList.removeChild(li);
    })

    li.addEventListener("click",function(){
        li.classList.toggle("completed");
    })
    
}



