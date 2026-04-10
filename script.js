// 1

let a = document.querySelector('#inputNumberOne')
let b = document.querySelector('#inputNumberTwo')
let c = document.querySelector('#inputNumberThree')
let buttonSumNumber = document.querySelector('#buttonSumNumber')
let resultSumNumber = document.querySelector('#resultSumNumber')

buttonSumNumber.addEventListener('click', () => {
    p = Number(a.value)+Number(b.value)+Number(c.value);
    resultSumNumber.innerHTML = "Результат: " + (p);
})

//2

let buttonCreateCircle = document.querySelector('#buttonCreateCircleAndCube')
let containerCircle = document.querySelector('.containerCircle')
let containerCube = document.querySelector('.containerCube')

function createCircle () {
let newCircle = document.createElement('div');
containerCircle.appendChild(newCircle);
newCircle.style.height = '100px';
newCircle.style.width = '100px';
newCircle.style.backgroundColor = 'lime';
newCircle.style.borderRadius = '50%';
}

function createCube () {
let newCube = document.createElement('div');
containerCube.appendChild(newCube);
newCube.style.height = '100px';
newCube.style.width = '100px';
newCube.style.backgroundColor = 'lime';
newCube.style.borderRadius = '10%';
}

buttonCreateCircle.addEventListener('click', createCircle);
buttonCreateCircle.addEventListener('click', createCube);

//3

let inputItem = document.querySelector('#inputItem');       
let buttonCreateItem = document.querySelector('#buttonCreateItem'); 
let listElement = document.querySelector('ul');                

function createItem() {
    let text = inputItem.value;
    let newItem = document.createElement('li');

    newItem.innerText = text;
    newItem.classList.add('styleList');
    listElement.appendChild(newItem);
    inputItem.value = '';
}

buttonCreateItem.addEventListener('click', createItem);