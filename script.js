const itemInput = document.getElementById("itemInput");
const addButton = document.getElementById("addButton");
const shoppingList = document.getElementById("shoppingList");

addButton.addEventListener('click', addItem);

function addItem() {
    const itemText = itemInput.value.trim();
    if (itemText !== '') {
        const listItem = document.createElement('li');

        const itemSpan = document.createElement('span');
        itemSpan.textContent = itemText;
        listItem.appendChild(itemSpan);

        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.addEventListener('click', editItem);
        listItem.appendChild(editButton);

        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.addEventListener('click', removeItem);
        listItem.appendChild(removeButton);

        shoppingList.appendChild(listItem);
        itemInput.value = '';
    }
}

function removeItem(event) {
    const listItem = event.target.parentElement;
    shoppingList.removeChild(listItem);
}

function editItem(event) {
    const listItem = event.target.parentElement;
    const itemSpan = listItem.querySelector('span');
    const currentText = itemSpan.textContent;

    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.value = currentText;
    listItem.replaceChild(editInput, itemSpan);

    const editButton = event.target;
    editButton.textContent = 'Save';
    editButton.removeEventListener('click', editItem);
    editButton.addEventListener('click', saveItem);
}

function saveItem(event) {
    const listItem = event.target.parentElement;
    const editInput = listItem.querySelector('input');
    const newText = editInput.value.trim();

    if (newText !== '') {
        const itemSpan = document.createElement('span');
        itemSpan.textContent = newText;
        listItem.replaceChild(itemSpan, editInput);

        const saveButton = event.target;
        saveButton.textContent = 'Edit';
        saveButton.removeEventListener('click', saveItem);
        saveButton.addEventListener('click', editItem);
    } else {
        removeItem(event);
    }
}
