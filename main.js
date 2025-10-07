/* main.js — interactions : menu, smooth scroll, lightbox, form demo */

document.addEventListener('DOMContentLoaded', function() {
  // footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  navToggle && navToggle.addEventListener('click', function() {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    if (!expanded) {
      mainNav.style.display = 'block';
    } else {
      mainNav.style.display = 'none';
    }
  });

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
        if (window.innerWidth < 760 && mainNav) mainNav.style.display = 'none';
      }
    });
  });

  // lightbox: open on image click
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbClose = document.getElementById('lb-close');

  document.querySelectorAll('.masonry .piece img, .gallery-grid img, .card-3d img').forEach(img=>{
    img.addEventListener('click', function(){
      const src = this.dataset.full || this.src;
      lbImg.src = src;
      lightbox.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLB() {
    lightbox.setAttribute('aria-hidden','true');
    lbImg.src = '';
    document.body.style.overflow = '';
  }
  lbClose && lbClose.addEventListener('click', closeLB);
  lightbox && lightbox.addEventListener('click', function(e){
    if (e.target === lightbox) closeLB();
  });

  // demo form: prevent submission
  const form = document.getElementById('contact-form');
  if (form) form.addEventListener('submit', function(e){
    e.preventDefault();
    alert('Merci — message simulé (intègre un back-end pour envoyer).');
    form.reset();
  });
});
