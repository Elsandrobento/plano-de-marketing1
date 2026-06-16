document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  const progressBar = document.querySelector('.progress-bar');
  const slideIndicator = document.getElementById('slideIndicator');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnTheme = document.getElementById('btnTheme');
  const btnIndex = document.getElementById('btnIndex');
  const btnFullscreen = document.getElementById('btnFullscreen');
  
  const drawer = document.getElementById('slideIndexDrawer');
  const btnDrawerClose = document.getElementById('btnDrawerClose');
  const drawerSlideList = document.getElementById('drawerSlideList');
  
  let currentSlide = 0;
  const totalSlides = slides.length;
  
  // Touch variables
  let touchStartX = 0;
  let touchEndX = 0;

  // Initialize slides state
  function updateSlides() {
    slides.forEach((slide, index) => {
      if (index === currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update Progress Bar
    const progressPercent = ((currentSlide + 1) / totalSlides) * 100;
    if (progressBar) progressBar.style.width = `${progressPercent}%`;

    // Update Slide Indicator Text
    if (slideIndicator) {
      slideIndicator.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`;
    }

    // Enable/disable navigation buttons
    if (btnPrev) btnPrev.disabled = currentSlide === 0;
    if (btnNext) {
      if (currentSlide === totalSlides - 1) {
        btnNext.innerHTML = '<span class="nav-text">Fim</span> <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0" d="M5 13l4 4L19 7"/></svg>';
      } else {
        btnNext.innerHTML = '<span class="nav-text">Seguinte</span> <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>';
      }
    }

    // Trigger chart animation if entering chart slides
    animateCharts();

    // Highlight active item in the drawer index
    const drawerItems = document.querySelectorAll('.slide-item-link');
    drawerItems.forEach((item, index) => {
      if (index === currentSlide) {
        item.classList.add('active');
        // Scroll into view
        item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else {
        item.classList.remove('active');
      }
    });
  }

  // Animate SVG/CSS bars on budget slides
  function animateCharts() {
    const activeSlide = slides[currentSlide];
    const bars = activeSlide.querySelectorAll('.budget-bar-fill');
    
    // First, reset all bars in other slides to 0 width
    document.querySelectorAll('.budget-bar-fill').forEach(bar => {
      if (!activeSlide.contains(bar)) {
        bar.style.width = '0%';
      }
    });
    
    // Animate active slide bars after a short delay
    setTimeout(() => {
      bars.forEach(bar => {
        const val = bar.getAttribute('data-target-width');
        if (val) {
          bar.style.width = val;
        }
      });
    }, 150);
  }

  // Navigation functions
  function nextSlide() {
    if (currentSlide < totalSlides - 1) {
      currentSlide++;
      updateSlides();
    }
  }

  function prevSlide() {
    if (currentSlide > 0) {
      currentSlide--;
      updateSlides();
    }
  }

  function goToSlide(index) {
    if (index >= 0 && index < totalSlides) {
      currentSlide = index;
      updateSlides();
    }
  }

  // Bind Buttons
  if (btnPrev) btnPrev.addEventListener('click', prevSlide);
  if (btnNext) btnNext.addEventListener('click', () => {
    if (currentSlide === totalSlides - 1) {
      // Go to first slide or close
      goToSlide(0);
    } else {
      nextSlide();
    }
  });

  // Theme Toggler
  if (btnTheme) {
    btnTheme.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const isLight = document.body.classList.contains('light-theme');
      btnTheme.innerHTML = isLight 
        ? '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>' // Moon icon
        : '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"/></svg>'; // Sun icon
    });
  }

  // Fullscreen Toggler
  if (btnFullscreen) {
    btnFullscreen.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
          console.error(`Erro ao ativar modo ecrã inteiro: ${err.message}`);
        });
      } else {
        document.exitFullscreen();
      }
    });
  }

  // Drawer Menu logic
  if (btnIndex) {
    btnIndex.addEventListener('click', () => {
      drawer.classList.add('open');
    });
  }

  if (btnDrawerClose) {
    btnDrawerClose.addEventListener('click', () => {
      drawer.classList.remove('open');
    });
  }

  // Close drawer if clicking outside
  document.addEventListener('click', (e) => {
    if (drawer.classList.contains('open') && 
        !drawer.contains(e.target) && 
        !btnIndex.contains(e.target)) {
      drawer.classList.remove('open');
    }
  });

  // Populate slide index list dynamically
  slides.forEach((slide, index) => {
    const titleText = slide.querySelector('.slide-title')?.textContent || `Slide ${index + 1}`;
    const tagText = slide.querySelector('.slide-tag')?.textContent || 'Intellectus';
    
    const li = document.createElement('li');
    li.className = 'slide-item-link';
    if (index === currentSlide) li.classList.add('active');
    
    li.innerHTML = `
      <span class="slide-item-num">${String(index + 1).padStart(2, '0')}</span>
      <div style="display:flex; flex-direction:column; gap:2px;">
        <span style="font-weight:600; color:var(--text-primary); text-overflow:ellipsis; overflow:hidden; white-space:nowrap; max-width:200px;">${titleText}</span>
        <span style="font-size:0.7rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.05em;">${tagText}</span>
      </div>
    `;
    
    li.addEventListener('click', () => {
      goToSlide(index);
      drawer.classList.remove('open');
    });
    
    if (drawerSlideList) drawerSlideList.appendChild(li);
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      nextSlide();
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      prevSlide();
      e.preventDefault();
    } else if (e.key === 'Home') {
      goToSlide(0);
      e.preventDefault();
    } else if (e.key === 'End') {
      goToSlide(totalSlides - 1);
      e.preventDefault();
    } else if (e.key === 'Escape') {
      drawer.classList.remove('open');
    }
  });

  // Wheel navigation (with debounce)
  let lastWheelTime = 0;
  document.addEventListener('wheel', (e) => {
    const currentTime = new Date().getTime();
    if (currentTime - lastWheelTime < 1000) return; // 1s debounce
    
    if (e.deltaY > 50) {
      nextSlide();
      lastWheelTime = currentTime;
    } else if (e.deltaY < -50) {
      prevSlide();
      lastWheelTime = currentTime;
    }
  });

  // Swipe Navigation
  document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const swipeThreshold = 50;
    if (touchStartX - touchEndX > swipeThreshold) {
      nextSlide(); // Swipe Left -> Next
    } else if (touchEndX - touchStartX > swipeThreshold) {
      prevSlide(); // Swipe Right -> Prev
    }
  }

  // Initial update
  updateSlides();
});
