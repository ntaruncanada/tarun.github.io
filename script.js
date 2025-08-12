
// Reveal elements on scroll
document.addEventListener('DOMContentLoaded', function(){
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, {threshold: 0.12});

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Simple floating bubble for hero-right
  const right = document.querySelector('.hero-right');
  if(right){
    const bubble = document.createElement('div');
    bubble.className = 'gradient-bubble';
    right.style.position = 'relative';
    right.appendChild(bubble);
  }
});
