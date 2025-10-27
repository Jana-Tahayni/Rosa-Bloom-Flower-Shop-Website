 const cardsPerPage = 6;
  let currentPage = 1;

  function showPage(page) {
    const cards = document.querySelectorAll('.card-item');
    const totalPages = Math.ceil(cards.length / cardsPerPage);
    currentPage = Math.max(1, Math.min(page, totalPages));

    cards.forEach((card, index) => {
      card.style.display = (index >= (currentPage - 1) * cardsPerPage && index < currentPage * cardsPerPage) ? 'block' : 'none';
    });

    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';

    for (let i = 1; i <= totalPages; i++) {
      const li = document.createElement('li');
      li.className = `page-item ${i === currentPage ? 'active' : ''}`;
      li.innerHTML = `<a class="page-link" href="#">${i}</a>`;
      li.addEventListener('click', (e) => {
        e.preventDefault();
        showPage(i);
      });
      pagination.appendChild(li);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    showPage(1);
  });