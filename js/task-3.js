const inputElem = document.querySelector('#name-input');
const outputElem = document.querySelector('#name-output');

inputElem.addEventListener('input', handleInput);

function handleInput(event) {
  const value = inputElem.value.trim();
  outputElem.textContent = value === '' ? 'Anonymous' : value;
  console.log(value);
 
}

