document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 20,
        behavior: 'smooth'
      });
    }
  });
});

function animateProgressBars() {
  const progressBars = document.querySelectorAll('.progress');
  progressBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

    if (isVisible && bar.style.width === '') {
      const skill = bar.getAttribute('data-skill');
      let width = '0%';

      switch (skill) {
        case 'java':
          width = '89%';
          break;
        case 'html':
          width = '95%';
          break;
        case 'python':
          width = '87%';
          break;
        case 'design':
          width = '67%';
          break;
        default:
          width = '70%';
      }

      bar.style.width = width;
    }
  });
}


window.addEventListener('scroll', animateProgressBars);
window.addEventListener('load', animateProgressBars);


                    