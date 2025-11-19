const btn = document.querySelector('.btn-js');
const model = document.querySelector('.btn-klick');
const img = document.querySelector('.img-js');
const btnWr = document.querySelector('.btn-header');
const inpt = document.querySelectorAll('.section-4-card-btn');

btn.addEventListener('click', () => {
    model.style.display = 'block';
})

inpt.forEach((item) => {
  item.addEventListener('click', () => {
    model.style.display = 'block';
  })
}
) 

btnWr.addEventListener('click', () => {
    model.style.display = 'block';
})

img.addEventListener('click', () => {
    model.style.display = 'none';
})
  const swiper = new Swiper('.swiper', {
    loop: true, // бесконечный слайдер
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });

  function salomBer() {
    model.style.display = 'block'
}

// Har 2 soniyada funksiyani chaqirish
let intervalID = setTimeout(salomBer, 30000);
