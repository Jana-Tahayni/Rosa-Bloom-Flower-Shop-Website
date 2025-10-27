function paginateCards(containerId, paginationId, cardsPerPage = 3) {
  const container = document.getElementById(containerId);
  const cards = container.querySelectorAll('.card-item');
  const pagination = document.getElementById(paginationId);
  const totalPages = Math.ceil(cards.length / cardsPerPage);

  function showPage(page) {
    const start = (page - 1) * cardsPerPage;
    const end = start + cardsPerPage;

    cards.forEach((card, index) => {
      card.style.display = (index >= start && index < end) ? '' : 'none';
    });

    pagination.innerHTML = '';
    for (let i = 1; i <= totalPages; i++) {
      const li = document.createElement('li');
      li.className = `page-item ${i === page ? 'active' : ''}`;
      li.innerHTML = `<a class="page-link" href="#">${i}</a>`;
      li.addEventListener('click', (e) => {
        e.preventDefault();
        showPage(i);
      });
      pagination.appendChild(li);
    }
  }

  if (cards.length > 0) showPage(1);
}
