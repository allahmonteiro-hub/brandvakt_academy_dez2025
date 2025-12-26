class NetflixCarousel {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
    if (!this.container) return;
    this.track = this.container.querySelector('.carousel-track');
    this.cards = Array.from(this.track.querySelectorAll('.course-card'));
    this.prevBtn = this.container.querySelector('.carousel-btn--prev');
    this.nextBtn = this.container.querySelector('.carousel-btn--next');
    this.currentIndex = 0;
    this.gap = 24;
    this.init();
  }
  init() {
    this.calculateDimensions();
    this.updateButtons();
    this.attachEvents();
    window.addEventListener('resize', () => { this.calculateDimensions(); this.updateButtons(); });
  }
  getCardsToShow() {
    const width = window.innerWidth;
    if (width >= 1400) return 5;
    if (width >= 1200) return 4;
    if (width >= 900) return 3;
    if (width >= 600) return 2;
    return 1;
  }
  calculateDimensions() {
    this.cardsToShow = this.getCardsToShow();
    const containerWidth = this.track.offsetWidth;
    this.cardWidth = (containerWidth - (this.gap * (this.cardsToShow - 1))) / this.cardsToShow;
    this.cards.forEach(card => {
      card.style.minWidth = `${this.cardWidth}px`;
      card.style.maxWidth = `${this.cardWidth}px`;
    });
  }
  attachEvents() {
    if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prev());
    if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.next());
  }
  prev() { if (this.currentIndex > 0) { this.currentIndex--; this.scroll(); } }
  next() { const maxIndex = Math.ceil(this.cards.length / this.cardsToShow) - 1; if (this.currentIndex < maxIndex) { this.currentIndex++; this.scroll(); } }
  scroll() {
    const scrollAmount = (this.cardWidth + this.gap) * this.cardsToShow * this.currentIndex;
    this.track.style.transform = `translateX(-${scrollAmount}px)`;
    this.updateButtons();
  }
  updateButtons() {
    const maxIndex = Math.ceil(this.cards.length / this.cardsToShow) - 1;
    if (this.prevBtn) this.prevBtn.style.opacity = this.currentIndex === 0 ? '0.3' : '1';
    if (this.nextBtn) this.nextBtn.style.opacity = this.currentIndex >= maxIndex ? '0.3' : '1';
  }
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.carousel-container').forEach((c, i) => {
    c.classList.add(`carousel-${i}`);
    new NetflixCarousel(`.carousel-${i}`);
  });
});