const list = document.querySelector("#myList");

function addItem() {
    const newItem = document.createElement("li");
    newItem.textContent = "Item 4";
    list.appendChild(newItem);
}

function removeItem() {
    const items = list.querySelectorAll("li");
    if (items.length > 0) {
        list.removeChild(items[items.length - 1]);
    }
}