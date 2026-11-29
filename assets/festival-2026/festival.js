const eventSection = document.querySelector('#event');
const mobileBooking = document.querySelector('.mobile-cta');

if (eventSection && mobileBooking && 'IntersectionObserver' in window) {
  const originalHref = mobileBooking.getAttribute('href');
  const originalText = mobileBooking.textContent;
  new IntersectionObserver(([entry]) => {
    mobileBooking.setAttribute('href', entry.isIntersecting ? '#festival-terms' : originalHref);
    mobileBooking.textContent = entry.isIntersecting ? '感謝祭の参加費・お持ち帰り' : originalText;
  }, { rootMargin: '-15% 0px -15% 0px' }).observe(eventSection);
}
