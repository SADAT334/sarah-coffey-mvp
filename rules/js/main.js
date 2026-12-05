document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('exhibitionTrack');
  const scrollLeftBtn = document.getElementById('scrollLeft');
  const scrollRightBtn = document.getElementById('scrollRight');

  function getScrollStep() {
    const firstCard = track?.querySelector('.exhibition-card');
    if (!firstCard) return 340;
    const trackStyle = window.getComputedStyle(track);
    const gap = parseFloat(trackStyle.columnGap || trackStyle.gap || '24');
    return firstCard.getBoundingClientRect().width + gap;
  }

  if (track && scrollRightBtn && scrollLeftBtn) {
    scrollRightBtn.addEventListener('click', () => {
      track.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
    });

    scrollLeftBtn.addEventListener('click', () => {
      track.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
    });
  }

  // Card Click Preview Modal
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
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function hideModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  }

  closeModal?.addEventListener('click', hideModal);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      hideModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('active')) {
      hideModal();
    }
  });

  // One-Click Copy Email
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('emailAddress')?.textContent.trim();

  if (copyBtn && emailText && navigator.clipboard) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(emailText).then(() => {
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy Email';
        }, 2000);
      });
    });
  }
});