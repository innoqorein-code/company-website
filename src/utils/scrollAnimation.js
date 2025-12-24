// Premium scroll animations for fade-in effects
export const observeElements = () => {
  if (typeof window === 'undefined') return;

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with data-animate attribute
  document.querySelectorAll('[data-animate]').forEach((el) => {
    observer.observe(el);
  });
};

export const initScrollAnimations = () => {
  if (typeof window === 'undefined') return;
  
  // Add CSS for animation
  const style = document.createElement('style');
  style.textContent = `
    [data-animate] {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    
    [data-animate].animate-fade-in-up {
      opacity: 1;
      transform: translateY(0);
    }
    
    [data-animate-delay="100"] {
      transition-delay: 0.1s;
    }
    
    [data-animate-delay="200"] {
      transition-delay: 0.2s;
    }
    
    [data-animate-delay="300"] {
      transition-delay: 0.3s;
    }
  `;
  document.head.appendChild(style);
  
  // Initialize observer
  observeElements();
};

