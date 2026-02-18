let poetry = document.querySelector('#poetry');
console.log(poetry.textContent);
let change = document.querySelector('.change');
change.addEventListener('click', ()=>{
    poetry.innerHTML =  `Играют волны — ветер свищет, <br>
                          И мачта гнется и скрыпит…  <br>
                          Увы! он счастия не ищет <br>
                          И не от счастия бежит!`
})


let img = document.querySelector('.img');

img.addEventListener('mouseover', () => {
    img.style.maxWidth = "400px";
})

let list = document.querySelector('.list');
let addButton = document.querySelector('.add');
let removeButton = document.querySelector('.remove');

addButton.addEventListener('click', () => {
    let newLi = document.createElement('li');
    newLi.textContent = prompt('Введите текст');
    list.appendChild(newLi)
})


removeButton.addEventListener('click', () => {
    let listLast = list.lastElementChild;
    if (listLast) {
        listLast.remove();
    }
})

const input = document.querySelector('#input');
const output = document.querySelector('#output');

input.addEventListener('input', () => {
    output.textContent = input.value;
});

const form = document.querySelector('#user');
const users = document.querySelector('#users-wrap');

form.addEventListener('submit', (event) => {
    event.preventDefault(); 

    const name = document.querySelector('#name').value;
    const age = document.querySelector('#age').value;
    const card = document.createElement('div');
    card.textContent = `Имя: ${name}, возраст: ${age}`;
    users.appendChild(card);
    form.reset();
});