const form = document.querySelector("#form")
const textInput = document.querySelector("#input-text")
const textarea = document.querySelector("#textarea")
const list = document.querySelector("#list")

form.addEventListener('submit', function (e) {

    e.preventDefault();

    const text = textInput.value.trim()
    const showTextarea = textarea.value.trim();

    if (text !== "" && showTextarea !== "") {

        const li = document.createElement("li")

        const span = document.createElement("span")
        span.className = "post-text"
        span.textContent = showTextarea;
        li.appendChild(span)

        const img = document.createElement("img")
        img.src = text; 
        li.appendChild(img)

        const deleteBtn = document.createElement("button")
        deleteBtn.textContent = "Delete Button";

        deleteBtn.addEventListener('click', function () {
            li.remove()
        })

        const editBtn = document.createElement("button")
        editBtn.textContent = "Edit Button";

        editBtn.addEventListener('click', function () {
            const newText = prompt("Edit your Post")
            if (newText !== null && newText.trim() !== "") {
                span.textContent = newText;
            }
        })

        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li)
    }
});