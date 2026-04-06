/* ═══════════════════════════════════════════════
   AI DEV — script.js
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────
     1. FAQ Accordion
  ───────────────────────────── */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer   = item.querySelector('.faq-answer');

    // Wrap inner content for smooth height animation
    const inner = document.createElement('div');
    inner.className = 'faq-answer-inner';
    inner.innerHTML = answer.innerHTML;
    answer.innerHTML = '';
    answer.appendChild(inner);

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      faqItems.forEach(other => {
        if (other !== item && other.classList.contains('open')) {
          other.classList.remove('open');
          other.querySelector('.faq-answer').style.maxHeight = '0';
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      if (isOpen) {
        item.classList.remove('open');
        answer.style.maxHeight = '0';
        question.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        answer.style.maxHeight = inner.scrollHeight + 48 + 'px';
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ─────────────────────────────
     2. FAQ Filter Tabs
  ───────────────────────────── */
  const tabs     = document.querySelectorAll('.tab');
  const faqList  = document.querySelectorAll('.faq-item');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Active tab styling
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      faqList.forEach(item => {
        const category = item.dataset.category;
        const match = filter === 'all' || category === filter;

        if (match) {
          item.classList.remove('hidden');
          // Staggered reveal
          item.style.animationDelay = '';
          item.style.opacity = '0';
          item.style.transform = 'translateY(16px)';
          requestAnimationFrame(() => {
            item.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          });
        } else {
          item.classList.add('hidden');
          // Close if open
          if (item.classList.contains('open')) {
            item.classList.remove('open');
            item.querySelector('.faq-answer').style.maxHeight = '0';
          }
        }
      });
    });
  });

  /* ─────────────────────────────
     3. Scroll Reveal
  ───────────────────────────── */
  const revealTargets = document.querySelectorAll('.step-card, .faq-item');

  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ─────────────────────────────
     4. Back to Top Button
  ───────────────────────────── */
  const backBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backBtn.classList.add('visible');
    } else {
      backBtn.classList.remove('visible');
    }
  });

  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ─────────────────────────────
     5. Hero Parallax (lightweight)
  ───────────────────────────── */
  const heroVisual = document.querySelector('.hero__visual');

  if (heroVisual) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroVisual.style.transform = `translateY(${scrollY * 0.12}px)`;
      }
    }, { passive: true });
  }

  /* ─────────────────────────────
     6. Active nav highlight on scroll
  ───────────────────────────── */
  const sections = document.querySelectorAll('section[id]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.title = `AI DEV — ${entry.target.id === 'faq' ? 'FAQ' : 'หลักการทำงาน'}`;
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  /* ─────────────────────────────
     7. Typing effect on hero title accent line
  ───────────────────────────── */
  const accentLine = document.querySelector('.title-line.accent');

  if (accentLine) {
    const originalText = accentLine.textContent.trim();
    accentLine.textContent = '';
    accentLine.style.borderRight = '2px solid var(--accent)';

    let i = 0;
    const typeInterval = setInterval(() => {
      accentLine.textContent += originalText[i];
      i++;
      if (i >= originalText.length) {
        clearInterval(typeInterval);
        // Remove cursor after done
        setTimeout(() => {
          accentLine.style.borderRight = 'none';
        }, 800);
      }
    }, 80);
  }

  /* ─────────────────────────────
     8. Keyboard Accessibility for FAQ
  ───────────────────────────── */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      faqItems.forEach(item => {
        if (item.classList.contains('open')) {
          item.classList.remove('open');
          item.querySelector('.faq-answer').style.maxHeight = '0';
          item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  /* ─────────────────────────────
     9. Smooth scroll for anchor links
  ───────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 40;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  console.log('%c🤖 AI DEV — พร้อมทำงานแล้ว!', 'color: #00ff88; font-family: monospace; font-size: 14px; font-weight: bold;');
});
