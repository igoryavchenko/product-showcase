/* 
  1. КНОПКА "Добавить в корзину"
  ---------------------------------
  Кнопка имеет класс .product__btn с ID #add-to-cart.
  При нажатии увеличивает число товаров в .cart__count.
*/

// Находим элемент счётчика корзины
const cartCount = document.querySelector('.cart__count');

// Создаём переменную для хранения количества товаров
let cartItems = 0;

// Находим кнопку "Добавить в корзину"
const addToCartBtn = document.getElementById('add-to-cart');

// Добавляем обработчик события на кнопку
addToCartBtn.addEventListener('click', () => {
  cartItems++; // увеличиваем счётчик
  cartCount.textContent = cartItems; // обновляем текст в корзине
});


/* 
  2. РЕЙТИНГ — интерактивные SVG-звёзды
  ---------------------------------
  Каждая звезда имеет класс .rating__star и data-value от 1 до 5.
  При наведении — подсвечиваются все до текущей.
  При клике — сохраняется выбранный рейтинг.
*/

// Находим блок с рейтингом
const ratingBlock = document.getElementById('product-rating');

// Получаем все SVG-звёзды внутри блока
const stars = ratingBlock.querySelectorAll('.rating__star');

// Переменная для хранения выбранного рейтинга
let selectedRating = 0;

// Перебираем каждую звезду
stars.forEach((star, index) => {
  // Наведение мыши — подсветка
  star.addEventListener('mouseover', () => {
    stars.forEach((s, i) => {
      s.classList.toggle('active', i <= index);
    });
  });

  // Клик — сохраняем рейтинг
  star.addEventListener('click', () => {
    selectedRating = index + 1;
  });

  // Уход мыши — возвращаем сохранённый рейтинг
  ratingBlock.addEventListener('mouseleave', () => {
    stars.forEach((s, i) => {
      s.classList.toggle('active', i < selectedRating);
    });
  });
});


/* 
  3. СКРЫТИЕ ШАПКИ ПРИ СКРОЛЛЕ
  ---------------------------------
  Если пользователь скроллит вниз — шапка скрывается.
  Если вверх — появляется снова.
*/

// Сохраняем предыдущую позицию скролла
let lastScrollTop = 0;

// Находим элемент шапки
const header = document.querySelector('.header');

// Добавляем обработчик скролла
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop) {
    // Скролл вниз — скрываем шапку
    header.style.transform = 'translateY(-100%)';
  } else {
    // Скролл вверх — показываем шапку
    header.style.transform = 'translateY(0)';
  }

  // Обновляем позицию
  lastScrollTop = scrollTop;
});


/* 
  4. МОДАЛЬНОЕ ОКНО 
  ---------------------------------
  Кнопка "i" имеет ID #info-btn.
  Открывает окно .modal-overlay.
  Закрытие по кнопке #close-dialog или клику вне окна.
*/

// Находим элементы модального окна
const openModalBtn = document.getElementById('info-btn');
const modalOverlay = document.getElementById('modal');
const closeModalBtn = document.getElementById('close-dialog');

// Открытие модального окна
openModalBtn.addEventListener('click', () => {
  modalOverlay.classList.add('active');
});

// Закрытие по кнопке
closeModalBtn.addEventListener('click', () => {
  modalOverlay.classList.remove('active');
});

// Закрытие по клику вне окна
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove('active');
  }
});
