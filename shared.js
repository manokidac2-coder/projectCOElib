document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-topic]').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('[data-topic]').forEach((item) => item.classList.remove('selected-topic'));
      card.classList.add('selected-topic');
    });
  });
});
