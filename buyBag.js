document.addEventListener('DOMContentLoaded', () => {
  const qtySpan = document.querySelector('.qty');
  const plusBtn = document.querySelector('.plus-btn');
  const minusBtn = document.querySelector('.minus-btn');
  const deleteBtn = document.querySelector('.delete-btn');
  const eyeBtn = document.querySelector('.eye-btn');
  const totalQty = document.getElementById('total-qty');
  const totalPrice = document.getElementById('total-price');
  const cartItem = document.querySelector('.cart-item');
  const popup = document.getElementById('image-popup');
  const popupImg = document.getElementById('popup-img');
  const closePopup = document.querySelector('.close-popup');

  let price = 70;

  function update(qty) {
    qtySpan.textContent = qty;
    totalQty.textContent = qty;
    totalPrice.textContent = (qty * price).toFixed(2);
  }

  plusBtn.addEventListener('click', () => {
    let qty = parseInt(qtySpan.textContent);
    qty++;
    update(qty);
  });

  minusBtn.addEventListener('click', () => {
    let qty = parseInt(qtySpan.textContent);
    if (qty > 1) {
      qty--;
      update(qty);
    }
  });

  deleteBtn.addEventListener('click', () => {
    cartItem.remove();
    update(0);
  });

  eyeBtn.addEventListener('click', () => {
    popupImg.src = cartItem.querySelector('img').src;
    popup.style.display = 'flex';
  });

  closePopup.addEventListener('click', () => {
    popup.style.display = 'none';
  });

  popup.addEventListener('click', e => {
    if (e.target === popup) {
      popup.style.display = 'none';
    }
  });
});
