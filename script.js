/* =====================================================
   UTS Pemrograman Web Dasar - Advanced JavaScript
   Nama: Rafa Septania Eka Putri
   NIM: A12.2024.07254
   ===================================================== */

(function() {
  'use strict';

  // ===== CONFIGURATION =====
  const CONFIG = {
    typingSpeed: 100,
    typingDelay: 2000,
    scrollThreshold: 100,
    animationDuration: 800,
    particleCount: 50
  };

  // ===== DOM ELEMENTS =====
  const elements = {
    body: document.body,
    header: document.querySelector('.header-glass'),
    themeToggle: document.getElementById('themeToggle'),
    showMessageBtn: document.getElementById('showMessageBtn'),
    backToTop: document.getElementById('backToTop'),
    scrollProgress: document.getElementById('scrollProgress'),
    typingText: document.getElementById('typingText'),
    contactForm: document.getElementById('contactForm'),
    formMessage: document.getElementById('formMessage'),
    navLinks: document.querySelectorAll('.nav-link'),
    statNumbers: document.querySelectorAll('.stat-number'),
    skillBars: document.querySelectorAll('.skill-progress')
  };

  // ===== UTILITY FUNCTIONS =====
  const utils = {
    // Debounce function
    debounce(func, wait) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    },

    // Throttle function
    throttle(func, limit) {
      let inThrottle;
      return function(...args) {
        if (!inThrottle) {
          func.apply(this, args);
          inThrottle = true;
          setTimeout(() => inThrottle = false, limit);
        }
      };
    },

    // Check if element is in viewport
    isInViewport(element, offset = 0) {
      const rect = element.getBoundingClientRect();
      return (
        rect.top >= 0 - offset &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
      );
    },

    // Get random number
    random(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    // Format date
    formatDate(date) {
      return new Date(date).toLocaleString('id-ID');
    }
  };

  // ===== THEME MANAGER =====
  const ThemeManager = {
    STORAGE_KEY: 'udinus-theme',
    
    init() {
      this.loadTheme();
      this.setupToggle();
      this.detectSystemTheme();
    },

    loadTheme() {
      const savedTheme = localStorage.getItem(this.STORAGE_KEY);
      if (savedTheme === 'dark') {
        this.setDarkMode();
      } else if (savedTheme === 'light') {
        this.setLightMode();
      }
    },

    setupToggle() {
      if (elements.themeToggle) {
        elements.themeToggle.addEventListener('click', () => {
          const isDark = elements.body.classList.contains('dark-mode');
          if (isDark) {
            this.setLightMode();
            localStorage.setItem(this.STORAGE_KEY, 'light');
          } else {
            this.setDarkMode();
            localStorage.setItem(this.STORAGE_KEY, 'dark');
          }
          this.animateToggle();
        });
      }
    },

    setDarkMode() {
      elements.body.classList.add('dark-mode');
      if (elements.themeToggle) {
        elements.themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
      }
    },

    setLightMode() {
      elements.body.classList.remove('dark-mode');
      if (elements.themeToggle) {
        elements.themeToggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
      }
    },

    animateToggle() {
      const icon = elements.themeToggle?.querySelector('i');
      if (icon) {
        icon.style.transform = 'rotate(360deg) scale(0.5)';
        setTimeout(() => {
          icon.style.transform = 'rotate(0deg) scale(1)';
        }, 300);
      }
    },

    detectSystemTheme() {
      const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      darkModeMediaQuery.addEventListener('change', (e) => {
        if (!localStorage.getItem(this.STORAGE_KEY)) {
          e.matches ? this.setDarkMode() : this.setLightMode();
        }
      });
    }
  };

  // ===== TYPING EFFECT =====
  const TypingEffect = {
    texts: [
      'Data Analyst',
      'Web Developer',
      'Problem Solver',
      'Tech Enthusiast',
      'System Information Student'
    ],
    currentIndex: 0,
    currentText: '',
    isDeleting: false,

    init() {
      if (elements.typingText) {
        this.type();
      }
    },

    type() {
      const fullText = this.texts[this.currentIndex];
      
      if (this.isDeleting) {
        this.currentText = fullText.substring(0, this.currentText.length - 1);
      } else {
        this.currentText = fullText.substring(0, this.currentText.length + 1);
      }

      elements.typingText.textContent = this.currentText;

      let typeSpeed = this.isDeleting ? 50 : CONFIG.typingSpeed;

      if (!this.isDeleting && this.currentText === fullText) {
        typeSpeed = CONFIG.typingDelay;
        this.isDeleting = true;
      } else if (this.isDeleting && this.currentText === '') {
        this.isDeleting = false;
        this.currentIndex = (this.currentIndex + 1) % this.texts.length;
        typeSpeed = 500;
      }

      setTimeout(() => this.type(), typeSpeed);
    }
  };

  // ===== SCROLL MANAGER =====
  const ScrollManager = {
    init() {
      this.setupScrollProgress();
      this.setupBackToTop();
      this.setupHeaderScroll();
      this.setupSmoothScroll();
      this.setupActiveNavigation();
    },

    setupScrollProgress() {
      const updateProgress = () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        if (elements.scrollProgress) {
          elements.scrollProgress.style.width = scrolled + '%';
        }

        // Update back to top circle progress
        const backToTop = elements.backToTop;
        if (backToTop) {
          const circleProgress = backToTop.querySelector('.circle-progress');
          if (circleProgress) {
            circleProgress.style.transform = `rotate(${scrolled * 3.6}deg)`;
          }
        }
      };

      window.addEventListener('scroll', utils.throttle(updateProgress, 16));
      updateProgress();
    },

    setupBackToTop() {
      if (!elements.backToTop) return;

      const toggleVisibility = () => {
        if (window.pageYOffset > CONFIG.scrollThreshold) {
          elements.backToTop.classList.add('show');
        } else {
          elements.backToTop.classList.remove('show');
        }
      };

      window.addEventListener('scroll', utils.throttle(toggleVisibility, 100));

      elements.backToTop.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    },

    setupHeaderScroll() {
      if (!elements.header) return;

      let lastScroll = 0;
      
      const handleScroll = () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
          elements.header.classList.add('scrolled');
        } else {
          elements.header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
      };

      window.addEventListener('scroll', utils.throttle(handleScroll, 100));
    },

    setupSmoothScroll() {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          e.preventDefault();
          const targetId = this.getAttribute('href');
          
          if (targetId === '#') return;
          
          const targetElement = document.querySelector(targetId);
          
          if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });

            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
              const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
              if (bsCollapse) {
                bsCollapse.hide();
              }
            }
          }
        });
      });
    },

    setupActiveNavigation() {
      const sections = document.querySelectorAll('section[id]');
      
      const updateActiveNav = () => {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          const sectionId = section.getAttribute('id');

          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            elements.navLinks.forEach(link => {
              link.classList.remove('active');
              if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
              }
            });
          }
        });
      };

      window.addEventListener('scroll', utils.throttle(updateActiveNav, 100));
      updateActiveNav();
    }
  };

  // ===== MESSAGE BUTTON (SOAL 4) =====
  const MessageButton = {
    colors: [
      '#f8f9fa',
      '#e7f3ff',
      '#fff3cd',
      '#d1e7dd',
      '#f8d7da',
      '#e2e3e5',
      '#cfe2ff',
      '#f5c2e7',
      '#d5f4e6',
      '#ffe5ec'
    ],

    init() {
      if (!elements.showMessageBtn) return;

      elements.showMessageBtn.addEventListener('click', () => {
        this.showMessage();
        this.changeBackground();
        this.createConfetti();
        this.animateButton();
      });

      // Double click to reset
      elements.showMessageBtn.addEventListener('dblclick', () => {
        this.resetBackground();
      });
    },

    showMessage() {
      // Alert untuk Soal 4 UTS
      alert('Halo, Rafa Septania Eka Putri! Selamat mengerjakan UTS.');
      
      console.log('='.repeat(50));
      console.log('🎯 FITUR UTS SOAL 4 BERHASIL DIJALANKAN!');
      console.log('='.repeat(50));
      console.log('👤 Nama: Rafa Septania Eka Putri');
      console.log('📝 NIM: A12.2024.07254');
      console.log('🎨 Background Color: Changed!');
      console.log('⏰ Timestamp:', utils.formatDate(new Date()));
      console.log('='.repeat(50));
    },

    changeBackground() {
      const randomColor = this.colors[Math.floor(Math.random() * this.colors.length)];
      
      // Smooth transition
      elements.body.style.transition = 'background-color 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      elements.body.style.backgroundColor = randomColor;

      console.log(`✅ Background changed to: ${randomColor}`);

      // Create ripple effect
      this.createRipple();
    },

    resetBackground() {
      elements.body.style.backgroundColor = '';
      console.log('🔄 Background reset to default');
      
      // Show toast notification
      this.showToast('Background direset ke warna default', 'info');
    },

    createConfetti() {
      const confettiCount = 50;
      const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe'];

      for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
          position: fixed;
          width: 10px;
          height: 10px;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          top: -10px;
          left: ${Math.random() * 100}%;
          opacity: ${Math.random()};
          transform: rotate(${Math.random() * 360}deg);
          animation: confetti-fall ${2 + Math.random() * 3}s linear forwards;
          pointer-events: none;
          z-index: 9999;
        `;

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
      }

      // Add confetti animation
      if (!document.getElementById('confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
          @keyframes confetti-fall {
            to {
              top: 100vh;
              transform: translateX(${Math.random() * 200 - 100}px) rotate(${Math.random() * 720}deg);
            }
          }
        `;
        document.head.appendChild(style);
      }
    },

    createRipple() {
      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(102, 126, 234, 0.4) 0%, transparent 70%);
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 9998;
        animation: ripple-expand 1.5s ease-out forwards;
      `;

      document.body.appendChild(ripple);

      setTimeout(() => ripple.remove(), 1500);

      if (!document.getElementById('ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.textContent = `
          @keyframes ripple-expand {
            to {
              width: 2000px;
              height: 2000px;
              opacity: 0;
            }
          }
        `;
        document.head.appendChild(style);
      }
    },

    animateButton() {
      const btn = elements.showMessageBtn;
      btn.style.transform = 'scale(0.9)';
      
      setTimeout(() => {
        btn.style.transform = 'scale(1.1)';
      }, 100);

      setTimeout(() => {
        btn.style.transform = 'scale(1)';
      }, 200);
    },

    showToast(message, type = 'success') {
      const toast = document.createElement('div');
      const bgColor = type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6';
      
      toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${bgColor};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        font-weight: 500;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: toast-slide-in 0.3s ease;
      `;
      toast.textContent = message;

      document.body.appendChild(toast);

      setTimeout(() => {
        toast.style.animation = 'toast-slide-out 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }, 3000);

      if (!document.getElementById('toast-style')) {
        const style = document.createElement('style');
        style.id = 'toast-style';
        style.textContent = `
          @keyframes toast-slide-in {
            from {
              transform: translateX(400px);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          @keyframes toast-slide-out {
            to {
              transform: translateX(400px);
              opacity: 0;
            }
          }
        `;
        document.head.appendChild(style);
      }
    }
  };

  // ===== COUNTER ANIMATION =====
  const CounterAnimation = {
    init() {
      this.observeCounters();
    },

    observeCounters() {
      if (!elements.statNumbers.length) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            this.animateCounter(entry.target);
          }
        });
      }, { threshold: 0.5 });

      elements.statNumbers.forEach(stat => observer.observe(stat));
    },

    animateCounter(element) {
      const target = parseInt(element.getAttribute('data-count'));
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          element.textContent = Math.ceil(current);
          requestAnimationFrame(updateCounter);
        } else {
          element.textContent = target;
        }
      };

      updateCounter();
    }
  };

  // ===== SKILLS ANIMATION =====
  const SkillsAnimation = {
    init() {
      this.observeSkills();
    },

    observeSkills() {
      if (!elements.skillBars.length) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const progress = entry.target.getAttribute('data-progress');
            setTimeout(() => {
              entry.target.style.width = progress + '%';
            }, 200);
          }
        });
      }, { threshold: 0.5 });

      elements.skillBars.forEach(skill => observer.observe(skill));
    }
  };

  // ===== AOS (ANIMATE ON SCROLL) =====
  const AOS = {
    init() {
      this.observeElements();
    },

    observeElements() {
      const elements = document.querySelectorAll('[data-aos]');
      if (!elements.length) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            // Optional: unobserve after animation
            // observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      });

      elements.forEach(el => {
        // Set delay based on data-aos-delay
        const delay = el.getAttribute('data-aos-delay');
        if (delay) {
          el.style.transitionDelay = delay + 'ms';
        }
        observer.observe(el);
      });
    }
  };

  // ===== FORM HANDLER =====
  const FormHandler = {
    init() {
      if (!elements.contactForm) return;

      elements.contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleSubmit();
      });

      // Real-time validation
      this.setupValidation();
    },

    handleSubmit() {
      const formData = {
        nama: document.getElementById('nama').value,
        email: document.getElementById('email').value,
        pesan: document.getElementById('pesan').value,
        timestamp: new Date().toISOString()
      };

      // Validate
      if (!this.validateForm(formData)) {
        this.showMessage('Harap isi semua field dengan benar!', 'error');
        return;
      }

      // Log to console
      console.log('📧 FORM KONTAK SUBMITTED');
      console.log('='.repeat(50));
      console.log('Nama:', formData.nama);
      console.log('Email:', formData.email);
      console.log('Pesan:', formData.pesan);
      console.log('Timestamp:', formData.timestamp);
      console.log('='.repeat(50));

      // Show success message
      this.showMessage(`Terima kasih ${formData.nama}! Pesan Anda telah terkirim.`, 'success');

      // Reset form
      elements.contactForm.reset();

      // Remove validation classes
      const inputs = elements.contactForm.querySelectorAll('.form-control-custom');
      inputs.forEach(input => {
        input.style.borderColor = '';
      });
    },

    validateForm(data) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return data.nama.length >= 3 && 
             emailRegex.test(data.email) && 
             data.pesan.length >= 10;
    },

    setupValidation() {
      const inputs = elements.contactForm.querySelectorAll('.form-control-custom');
      
      inputs.forEach(input => {
        input.addEventListener('blur', () => {
          if (input.value.trim() === '') {
            input.style.borderColor = '#ef4444';
          } else {
            input.style.borderColor = '#10b981';
          }
        });

        input.addEventListener('input', () => {
          if (input.value.trim() !== '') {
            input.style.borderColor = '#10b981';
          }
        });
      });
    },

    showMessage(message, type) {
      if (!elements.formMessage) return;

      elements.formMessage.textContent = message;
      elements.formMessage.className = `form-message ${type}`;
      elements.formMessage.style.display = 'block';

      setTimeout(() => {
        elements.formMessage.style.display = 'none';
      }, 5000);
    }
  };

  // ===== CURSOR EFFECTS =====
  const CursorEffects = {
    init() {
      this.createCursor();
      this.setupMouseTracking();
    },

    createCursor() {
      // Custom cursor for desktop only
      if (window.innerWidth <= 768) return;

      const cursor = document.createElement('div');
      cursor.id = 'custom-cursor';
      cursor.style.cssText = `
        width: 20px;
        height: 20px;
        border: 2px solid #667eea;
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease, opacity 0.2s ease;
        opacity: 0;
      `;
      document.body.appendChild(cursor);
    },

    setupMouseTracking() {
      const cursor = document.getElementById('custom-cursor');
      if (!cursor) return;

      document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        cursor.style.opacity = '1';
      });

      document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
      });

      // Scale on click
      document.addEventListener('mousedown', () => {
        cursor.style.transform = 'scale(0.8)';
      });

      document.addEventListener('mouseup', () => {
        cursor.style.transform = 'scale(1)';
      });

      // Scale on hover interactive elements
      const interactiveElements = document.querySelectorAll('a, button, .nav-link, .glass-card');
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
          cursor.style.transform = 'scale(1.5)';
          cursor.style.borderColor = '#f093fb';
        });

        el.addEventListener('mouseleave', () => {
          cursor.style.transform = 'scale(1)';
          cursor.style.borderColor = '#667eea';
        });
      });
    }
  };

  // ===== KEYBOARD NAVIGATION =====
  const KeyboardNavigation = {
    init() {
      document.addEventListener('keydown', (e) => {
        // ESC - Close mobile menu
        if (e.key === 'Escape') {
          const navbarCollapse = document.querySelector('.navbar-collapse.show');
          if (navbarCollapse) {
            bootstrap.Collapse.getInstance(navbarCollapse)?.hide();
          }
        }

        // Ctrl/Cmd + K - Focus search (if exists)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
          e.preventDefault();
          // Focus first input if available
          const firstInput = document.querySelector('input, textarea');
          firstInput?.focus();
        }

        // Home - Scroll to top
        if (e.key === 'Home') {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // End - Scroll to bottom
        if (e.key === 'End') {
          e.preventDefault();
          window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
      });
    }
  };

  // ===== PAGE LOADER =====
  const PageLoader = {
    init() {
      window.addEventListener('load', () => {
        this.hideLoader();
        this.initAnimations();
      });
    },

    hideLoader() {
      document.body.classList.add('loaded');
    },

    initAnimations() {
      // Animate elements on load
      const elements = document.querySelectorAll('.hero-content, .section-header');
      elements.forEach((el, index) => {
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, index * 100);
      });
    }
  };

  // ===== EASTER EGGS =====
  const EasterEggs = {
    konamiCode: ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'],
    konamiIndex: 0,

    init() {
      this.setupKonamiCode();
      this.setupConsoleArt();
    },

    setupKonamiCode() {
      document.addEventListener('keydown', (e) => {
        if (e.key === this.konamiCode[this.konamiIndex]) {
          this.konamiIndex++;
          if (this.konamiIndex === this.konamiCode.length) {
            this.activateKonami();
            this.konamiIndex = 0;
          }
        } else {
          this.konamiIndex = 0;
        }
      });
    },

    activateKonami() {
      console.log('%c🎮 KONAMI CODE ACTIVATED! 🎮', 'font-size: 20px; color: #667eea; font-weight: bold;');
      MessageButton.createConfetti();
      
      // Rainbow background animation
      let hue = 0;
      const interval = setInterval(() => {
        elements.body.style.background = `hsl(${hue}, 70%, 95%)`;
        hue = (hue + 1) % 360;
      }, 50);

      setTimeout(() => {
        clearInterval(interval);
        elements.body.style.background = '';
      }, 5000);
    },

    setupConsoleArt() {
      const art = `
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   ██████╗  █████╗ ███████╗ █████╗                        ║
║   ██╔══██╗██╔══██╗██╔════╝██╔══██╗                       ║
║   ██████╔╝███████║█████╗  ███████║                       ║
║   ██╔══██╗██╔══██║██╔══╝  ██╔══██║                       ║
║   ██║  ██║██║  ██║██║     ██║  ██║                       ║
║   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝  ╚═╝                       ║
║                                                            ║
║   PROFIL MAHASISWA UDINUS - UTS PWD 2025                  ║
║   Nama: Rafa Septania Eka Putri                           ║
║   NIM: A12.2024.07254                                      ║
║   Prodi: Sistem Informasi                                 ║
║                                                            ║
║   Made with ❤️ using HTML5, CSS3, Bootstrap & JavaScript ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
      `;

      console.log('%c' + art, 'color: #667eea; font-family: monospace;');
      console.log('%c✨ Welcome to my profile! ✨', 'font-size: 16px; color: #f093fb; font-weight: bold;');
      console.log('%c💡 Try the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A', 'color: #4facfe;');
    }
  };

  // ===== PERFORMANCE MONITOR =====
  const PerformanceMonitor = {
    init() {
      if (window.performance) {
        window.addEventListener('load', () => {
          setTimeout(() => {
            const perfData = window.performance.timing;
            const loadTime = perfData.loadEventEnd - perfData.navigationStart;
            
            console.log('⚡ PERFORMANCE METRICS');
            console.log('='.repeat(50));
            console.log('Page Load Time:', (loadTime / 1000).toFixed(2) + 's');
            console.log('DOM Ready:', ((perfData.domContentLoadedEventEnd - perfData.navigationStart) / 1000).toFixed(2) + 's');
            console.log('='.repeat(50));
          }, 0);
        });
      }
    }
  };

  // ===== INITIALIZATION =====
  const App = {
    init() {
      console.log('🚀 Initializing application...');
      
      // Initialize all modules
      ThemeManager.init();
      TypingEffect.init();
      ScrollManager.init();
      MessageButton.init();
      CounterAnimation.init();
      SkillsAnimation.init();
      AOS.init();
      FormHandler.init();
      CursorEffects.init();
      KeyboardNavigation.init();
      PageLoader.init();
      EasterEggs.init();
      PerformanceMonitor.init();

      console.log('✅ Application initialized successfully!');
      console.log('📱 Screen width:', window.innerWidth);
      console.log('🎨 Theme:', elements.body.classList.contains('dark-mode') ? 'Dark' : 'Light');
    }
  };

  // Start application when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
  } else {
    App.init();
  }

  // Expose utils for debugging
  window.UdinusProfile = {
    version: '2.0.0',
    author: 'Rafa Septania Eka Putri',
    nim: 'A12.2024.07254',
    utils: utils,
    theme: ThemeManager,
    message: MessageButton
  };

})();