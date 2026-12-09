// JavaScript for DecoNetwork CarePackage website

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return; // Skip if it's just a placeholder link
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add animation to resource cards when they come into view
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all resource cards
    document.querySelectorAll('.resource-card').forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
    
    // Current year for copyright in footer
    const yearSpan = document.createElement('span');
    yearSpan.textContent = new Date().getFullYear();
    document.querySelector('footer p:last-child').appendChild(yearSpan);
});

// Reports this page's height to the DecoNetwork Help Center
// Sizes the article frame to fit the page content
(function () {
  if (window.parent === window) return;   // opened directly, not in a frame

  var last = -1;
  var queued = false;

  // The height of the page's content. The <html> box holds everything, including margins of the
  // first and last elements that pass through <body>, and (unlike scrollHeight) is never
  // stretched to the frame's height.
  function contentHeight() {
    return Math.ceil(document.documentElement.getBoundingClientRect().height);
  }

  function post() {
    queued = false;
    var h = contentHeight();
    if (h === last) return;   // only report real changes
    last = h;
    // The height isn't private, so any page that embeds this one may receive it.
    window.parent.postMessage({ type: 'resize', height: h }, '*');
  }

  // Wait for the next frame, so a burst of changes is reported once
  function schedule() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(post);
  }

  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(schedule);
    ro.observe(document.documentElement);
    ro.observe(document.body);
  }
  window.addEventListener('load', schedule);
  window.addEventListener('resize', schedule);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  schedule();
})();
