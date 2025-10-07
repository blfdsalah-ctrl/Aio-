// Animated gradient is CSS-driven. Slider and interactions below.

// Reveal on scroll (IntersectionObserver)
(function(){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('show');
      }
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.fade-up').forEach(el=> obs.observe(el));
})();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    e.preventDefault();
    const id = this.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if(el) el.scrollIntoView({behavior:'smooth'});
  });
});

// Floating WhatsApp pulse effect (subtle)
(function(){
  const wp = document.querySelector('.floating-wp');
  if(!wp) return;
  setInterval(()=>{
    wp.animate([{transform:'translateY(0)'},{transform:'translateY(-6px)'},{transform:'translateY(0)'}],{duration:2200,iterations:1});
  }, 3200);
})();