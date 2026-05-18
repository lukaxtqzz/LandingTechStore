let index = 0;
const slides = document.querySelector('.slides');
const total = document.querySelectorAll('.slide').length;

let interval;

function showSlide(i) {
  index = (i + total) % total;
  slides.style.transform = `translateX(-${index * 100}%)`;
}

function startAuto() {
  interval = setInterval(() => {
    showSlide(index + 1);
  }, 3000);
}

function resetAuto() {
  clearInterval(interval);
  startAuto();
}

document.querySelector('.next').onclick = () => {
  showSlide(index + 1);
  resetAuto(); 
};

document.querySelector('.prev').onclick = () => {
  showSlide(index - 1);
  resetAuto();
};

startAuto();