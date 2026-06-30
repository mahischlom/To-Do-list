function addTask(){

let task=document.getElementById("task").value;

if(task==="") return;

let li=document.createElement("li");
li.innerHTML=task+" <button onclick='this.parentElement.remove()'>Delete</button>";

document.getElementById("list").appendChild(li);

localStorage.setItem("tasks",document.getElementById("list").innerHTML);

document.getElementById("task").value="";
}

window.onload=function(){
document.getElementById("list").innerHTML=
localStorage.getItem("tasks") || "";
}