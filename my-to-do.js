let input = document.querySelector("input");
let add = document.querySelector(".add");
let ul = document.querySelector("ul");

add.addEventListener("click", function() {
    let newList = document.createElement("li");
    newList.innerText = input.value;
    ul.appendChild(newList);
    input.value = "";

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    newList.appendChild(delBtn);
    delBtn.classList.add("delete");

    let markBtn = document.createElement("button");
    markBtn.innerText = "Mark as Done";
    newList.appendChild(markBtn);
    markBtn.classList.add("done");
})

function complete(event){
    let listItem = event.target.parentElement;
    let task = listItem.childNodes[0].textContent.trim();
    if(listItem.querySelector(".complete-msg")){
        return;
    }
    let message = document.createElement("p");
    message.classList.add("complete-msg");
    message.innerText = (`${task} is completed!`);
    listItem.appendChild(message);
}

ul.addEventListener("click", function(event) {
    if(event.target.classList.contains("delete")){
        event.target.parentElement.remove();
        console.log("Deleted");
    }
    if(event.target.classList.contains("done")){
        complete(event);
    }
});
