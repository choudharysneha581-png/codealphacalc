
const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.classList.contains('number') || btn.classList.contains('operator')) {
      currentInput += btn.textContent;
      display.value = currentInput;
    } else if (btn.classList.contains('clear')) {
      currentInput = '';
      display.value = '';
    } else if (btn.classList.contains('equal')) {
      try {
        currentInput = eval(currentInput).toString();
        display.value = currentInput;
      } catch {
        display.value = 'Error';
      }
    }
  });
});


function filterImages(category) {
  const images = document.querySelectorAll('.images img');
  images.forEach(img => {
    if (category === 'all' || img.classList.contains(category)) {
      img.classList.add('show');
    } else {
      img.classList.remove('show');
    }
  });
}
