let count = 0;
const btn = document.getElementById('btn');

btn.addEventListener('click', () => {
  count++;
  btn.textContent = `Счётчик: ${count}`; 
  console.log('Клик!', count);
});
