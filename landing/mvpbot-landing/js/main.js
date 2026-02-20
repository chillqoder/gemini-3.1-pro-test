import { initAnimations } from './animations.js';
import { initForms } from './forms.js';
import { calculateTokens } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Nav Toggle
  const toggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isVisible = nav.style.display === 'flex';
      
      if (!isVisible) {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.top = '100%';
        nav.style.left = '0';
        nav.style.width = '100%';
        nav.style.background = 'rgba(15, 23, 32, 0.95)';
        nav.style.padding = '2rem';
        nav.style.backdropFilter = 'blur(10px)';
        nav.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
      } else {
        nav.style.display = 'none';
      }
    });

    // Handle resize to fix nav display if window is resized to desktop width
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'row';
        nav.style.position = 'static';
        nav.style.background = 'none';
        nav.style.padding = '0';
        nav.style.borderBottom = 'none';
      } else {
        nav.style.display = 'none';
      }
    });
  }

  // Calculate Tokens for the token card
  calculateTokens();

  // Initialize scroll, animations and modals
  initAnimations();
  initForms();
});
