const typeFilter = document.getElementById('typeFilter');
const colorFilter = document.getElementById('colorFilter');
const cards = document.querySelectorAll('.option-card-wrapper');

function filterCards() {
  const selectedType = typeFilter.value;
  const selectedColor = colorFilter.value;

  cards.forEach(card => {
    const cardType = card.getAttribute('data-type');
    const cardColor = card.getAttribute('data-color');

    const matchesType = selectedType === 'all' || selectedType === cardType;
    const matchesColor = selectedColor === 'all' || selectedColor === cardColor;

    card.style.display = (matchesType && matchesColor) ? '' : 'none';
  });
}

typeFilter.addEventListener('change', filterCards);
colorFilter.addEventListener('change', filterCards);
