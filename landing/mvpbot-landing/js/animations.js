export function initAnimations() {
  // 1. Lenis Smooth Scroll
  if (window.Lenis) {
    const lenis = new window.Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // 2. AOS
  if (window.AOS) {
    window.AOS.init({
      once: true,
      offset: 50,
      duration: 800,
      easing: 'ease-out-cubic',
    });

    document.body.classList.add('aos-ready');
  }

  // 3. GSAP specific complex animations
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    
    // Abstract ORB entrance
    window.gsap.fromTo('.abstract-orb', 
      { scale: 0, opacity: 0 }, 
      { scale: 1, opacity: 0.6, duration: 2, delay: 0.2, ease: 'expo.out' }
    );
  }

  // Handle Lottie if provided in the future
  // if (window.lottie) { ... }
}
