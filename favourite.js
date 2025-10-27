document.querySelectorAll('.heart-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const card = this.closest('.product-card');
    card.remove();
    alert("Removed from favorites.");
    // Optionally: AJAX call to remove from DB
  });
});

document.querySelectorAll('.eye-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const card = this.closest('.product-card');
    const imgSrc = card.querySelector('img').src;
    document.getElementById('popup-img').src = imgSrc;
    document.getElementById('image-popup').style.display = 'flex';
  });
});

document.querySelectorAll('.cart-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const card = this.closest('.product-card');
    const productName = card.querySelector('h3').innerText;
    alert(`Added "${productName}" to your cart!`);
    // Optionally: simulate sending to cart backend
  });
});

// Close popup logic
document.querySelector('.close-popup').addEventListener('click', function() {
  document.getElementById('image-popup').style.display = 'none';
});

// Close popup by clicking outside content
document.getElementById('image-popup').addEventListener('click', function(e) {
  if (e.target === this) {
    this.style.display = 'none';
  }
});
