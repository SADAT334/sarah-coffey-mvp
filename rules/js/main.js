document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('exhibitionTrack');
  const scrollLeftBtn = document.getElementById('scrollLeft');
  const scrollRightBtn = document.getElementById('scrollRight');

  // Horizontal Exhibition Navigation Buttons
  const scrollAmount = 380;

  scrollRightBtn.addEventListener('click', () => {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  scrollLeftBtn.addEventListener('click', () => {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  // Card Click Preview Modal (Ready for video/reel embeds in Sprint 2)
  const cards = document.querySelectorAll('.exhibition-card');
  const modal = document.getElementById('previewModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalRole = document.getElementById('modalRole');
  const closeModal = document.getElementById('closeModal');

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      modalTitle.textContent = card.dataset.title;
      modalRole.textContent = card.dataset.role;
      modal.classList.add('active');
    });
  });

  closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  // One-Click Copy Email
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('emailAddress').textContent.trim();

  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(emailText).then(() => {
      copyBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.textContent = 'Copy Email';
      }, 2000);
    });
  });
});