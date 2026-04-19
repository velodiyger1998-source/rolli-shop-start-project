// Добавляем прослушку на все окна
window.addEventListener("click", function (event) {
  let counter;

  // Проверяем клик строго по кнопкам плюс или минус
  if (
    event.target.dataset.action === "plus" ||
    event.target.dataset.action === "minus"
  ) {
    //находим Обертку счетчика
    const counterWrapper = event.target.closest(".counter-wrapper");
    // Находим див с числом счетчика
    counter = counterWrapper.querySelector("[data-counter]");
  }

  // Проверяем является ли елемент кнопкой плюс
  if (event.target.dataset.action === "plus") {
    counter.innerText = ++counter.innerText;
  }

  // Проверяем является ли елемент кнопкой минус
  if (event.target.dataset.action === "minus") {


    // Проверяем,чтоб счетчик был больше одного
    if (parseInt(counter.innerText) > 1) {
      // Изменяем текст в счетчике уменьшая его на 1
      counter.innerText = --counter.innerText;

    } else if (event.target.closest('.cart-wrapper') && parseInt(counter.innerText) === 1) {
      // Удаляем товар из корзины
      event.target.closest('.cart-item').remove()

            //Отображение статуса корзины Пустая / Полная
          toggleCartStatus()

          calcCartPriceAndDelivery()
    }

  }


  //Проверяем клик на + или - внутри корзины
  if (event.target.hasAttribute('data-action') && event.target.closest('.cart-wrapper')) {
  // Пересчет общей стоимости товаров в корзине
  calcCartPriceAndDelivery();
  }

});
