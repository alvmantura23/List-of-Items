// SELECTORES
const itemForm = document.querySelector('.shopingL form');
const itemInput = document.getElementById('inputItem');
const itemList = document.querySelector('.items');
const clearBtn = document.getElementById('clearAll');
const itemFilter = document.getElementById('item');
const formBtn = document.getElementById('addItem');

let isEditMode = false;

// MOSTRAR DESDE STORAGE
function displayItems() {
  const items = getItemsFromStorage();
  items.forEach(item => addItemToDOM(item));
  checkUI();
}

// SUBMIT
function onAddItemSubmit(e) {
  e.preventDefault();

  const newItem = itemInput.value.trim();

  if (newItem === '') {
    alert('Please add an item');
    return;
  }

  if (isEditMode) {
    const itemToEdit = itemList.querySelector('.edit-mode');
    removeItemFromStorage(itemToEdit.querySelector('span').textContent);
    itemToEdit.remove();
    isEditMode = false;
  } else {
    if (checkIfItemExists(newItem)) {
      alert('That item already exists!');
      return;
    }
  }

  addItemToDOM(newItem);
  addItemToStorage(newItem);
  checkUI();
}

// CREAR ITEM
function addItemToDOM(item) {
  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = item;

  const button = document.createElement('button');
  button.className = 'delete';
  button.textContent = 'X';

  li.appendChild(span);
  li.appendChild(button);
  itemList.appendChild(li);
}

// STORAGE
function getItemsFromStorage() {
  return localStorage.getItem('items')
    ? JSON.parse(localStorage.getItem('items'))
    : [];
}

function checkIfItemExists(item) {
  const itemsFromStorage = getItemsFromStorage();
  return itemsFromStorage.includes(item);
}

function addItemToStorage(item) {
  const items = getItemsFromStorage();
  items.push(item);
  localStorage.setItem('items', JSON.stringify(items));
}


function removeItemFromStorage(item) {
  let items = getItemsFromStorage();
  items = items.filter(i => i !== item);
  localStorage.setItem('items', JSON.stringify(items));
}

// CLICK ITEM
function onClickItem(e) {
  if (e.target.classList.contains('delete')) {
    removeItem(e.target.parentElement);
  } else {
    setItemToEdit(e.target.closest('li'));
  }
}

// EDIT MODE
function setItemToEdit(item) {
  isEditMode = true;

  document
    .querySelectorAll('.items li')
    .forEach(li => li.classList.remove('edit-mode'));

  item.classList.add('edit-mode');
  formBtn.textContent = 'Update Item';
  formBtn.style.backgroundColor = '#228B22';
  itemInput.value = item.querySelector('span').textContent;
}

// REMOVE
function removeItem(item) {
  if (confirm('Are you sure?')) {
    removeItemFromStorage(item.querySelector('span').textContent);
    item.remove();
    checkUI();
  }
}

// CLEAR
function clearItems() {
  itemList.innerHTML = '';
  localStorage.removeItem('items');
  checkUI();
}

// FILTER
function filterItems(e) {
  const text = e.target.value.toLowerCase();
  document.querySelectorAll('.items li').forEach(item => {
    const name = item.querySelector('span').textContent.toLowerCase();
    item.style.display = name.includes(text) ? 'flex' : 'none';
  });
}

// UI
function checkUI() {
  itemInput.value = '';

  const items = itemList.querySelectorAll('li');

  clearBtn.style.display = items.length ? 'block' : 'none';
  itemFilter.style.display = items.length ? 'block' : 'none';

  formBtn.textContent = '+ Add Item';
  formBtn.style.backgroundColor = '#333';
  isEditMode = false;
}

// INIT
function init() {
  itemForm.addEventListener('submit', onAddItemSubmit);
  itemList.addEventListener('click', onClickItem);
  clearBtn.addEventListener('click', clearItems);
  itemFilter.addEventListener('input', filterItems);
  document.addEventListener('DOMContentLoaded', displayItems);
  checkUI();
}

init();
