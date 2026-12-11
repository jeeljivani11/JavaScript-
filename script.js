let form = document.getElementById("form");
let notes = document.getElementById("notes").value;
let li = document.getElementById("list");

let button = document.getElementById("btn");

button.addEventListener("submit",function(event){
    event.preventDefault();
    if(notes.value==""){
        alert("Enter the notes");
    }

    document.createElement(li);
    li.innerText=notes;

    document.getElementById("list").appendChild(li);
});