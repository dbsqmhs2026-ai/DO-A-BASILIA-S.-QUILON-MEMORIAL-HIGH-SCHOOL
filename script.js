/**
 * ==============================================================================
 * DOÑA BASILIA S. QUILON MEMORIAL HIGH SCHOOL (DBSQMHS) - WEBSITE SCRIPT
 * File: script.js
 * Function / Purpose:
 *   Naglalaman ng lahat ng interactive functionality ng website tulad ng:
 *   1. Single-Page Application (SPA) View Switching (walang page reload).
 *   2. Mobile Hamburger Menu Toggle (para sa mga cellphone at tablet).
 *   3. Poster Lightbox Modal (popup preview ng school announcement posters).
 *   4. Keyboard Accessibility (pagsara ng modal gamit ang Escape key).
 * ==============================================================================
 */

// Hintayin munang matapos ma-load ang buong HTML document bago patakbuhin ang scripts
document.addEventListener('DOMContentLoaded', () => {

  // ============================================================================
  // SECTION 1: DOM ELEMENT REFERENCES
  // Function: Kinukuha ang mga HTML element sa pamamagitan ng kanilang ID at Class
  // ============================================================================
  const navLinks = document.querySelectorAll('.nav-link');                  // Lahat ng navigation menu links (Home, About, etc.)
  const pageViews = document.querySelectorAll('.page-view');                // Lahat ng page views o sections sa page
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');          // Hamburger button para sa mobile
  const navLinksContainer = document.getElementById('navLinks');            // Ang listahan ng navigation links (<ul>)
  
  // Modal / Lightbox elements para sa mga anunsyo
  const posterModal = document.getElementById('posterModal');              // Fullscreen overlay ng poster modal
  const closePosterModal = document.getElementById('closePosterModal');    // Close (X) button ng poster modal
  const modalPosterImg = document.getElementById('modalPosterImg');        // <img> element sa loob ng modal
  const posterTriggers = document.querySelectorAll('.poster-trigger');      // Mga poster images na puwedeng i-click


  // ============================================================================
  // SECTION 2: MOBILE HAMBURGER MENU FUNCTIONALITY
  // Function: Nagbubukas at nagsasara ng navigation menu sa mga mobile screen
  // ============================================================================
  if (mobileMenuBtn && navLinksContainer) {
    // FUNCTION: Kapag pinindot ang hamburger button (tatlong guhit)
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // Pigilan ang pag-trigger sa labas na click listener
      mobileMenuBtn.classList.toggle('active');     // Nagiging hugis 'X' ang hamburger icon
      navLinksContainer.classList.toggle('open');    // Binubuksan o isinasara ang drawer menu
    });

    // FUNCTION: Kapag nag-click ang user sa labas ng menu habang nakabukas ito,
    // kusa itong magsasara para sa magandang user experience.
    document.addEventListener('click', (e) => {
      if (!navLinksContainer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileMenuBtn.classList.remove('active');
        navLinksContainer.classList.remove('open');
      }
    });
  }


  // ============================================================================
  // SECTION 3: SINGLE-PAGE VIEW SWITCHER (SPA NAVIGATION)
  // Function: Lumilipat ng tab/view (Home, About Us, Announcements, Contacts)
  // nang hindi nagre-reload ang browser page.
  // ============================================================================
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault(); // Pigilan ang standard jump anchor link behavior (#)

      // FUNCTION: Kusa isara ang mobile menu kapag may napiling tab ang user
      if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.classList.remove('active');
        navLinksContainer.classList.remove('open');
      }

      // FUNCTION: I-highlight ang kasalukuyang piniling nav link (Active State)
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      // FUNCTION: Kunin ang target view ID mula sa 'data-target' attribute (hal. 'about-view')
      const targetViewId = link.getAttribute('data-target');

      if (targetViewId) {
        const targetView = document.getElementById(targetViewId);
        
        // FUNCTION: Itago ang lahat ng kasalukuyang views at ilabas lamang ang napiling view
        if (targetView) {
          pageViews.forEach(v => v.classList.remove('active'));
          targetView.classList.add('active'); // Nilalagyan ng class na 'active' para maging visible (opacity: 1)
          
          // FUNCTION: I-scroll ang screen pabalik sa itaas para malinis ang pagbasa
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          // FUNCTION Fallback: Kung wala pa ang view, bumalik sa Home
          if (targetViewId === 'home-view' || targetViewId === 'about-view' || targetViewId === 'announcements-view' || targetViewId === 'contact-view') {
            pageViews.forEach(v => v.classList.remove('active'));
            const homeView = document.getElementById('home-view');
            if (homeView) homeView.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }
      }
    });
  });


  // ============================================================================
  // SECTION 4: ANNOUNCEMENT POSTER LIGHTBOX MODAL
  // Function: Nagpapakita ng pinalaking kopya ng poster kapag kinlik ng user
  // para mas madaling mabasa ang mga teksto ng anunsyo.
  // ============================================================================

  /**
   * FUNCTION: openPoster(imgSrc)
   * Parameter: imgSrc (URL ng larawan na napili)
   * Layunin: Ipinapasok ang link ng larawan sa modal at binubuksan ito sa screen.
   */
  function openPoster(imgSrc) {
    if (posterModal && modalPosterImg) {
      if (imgSrc) {
        modalPosterImg.src = imgSrc;
      }
      posterModal.classList.add('active'); // Ipinapakita ang overlay modal (display: flex)
    }
  }

  /**
   * FUNCTION: closePoster()
   * Layunin: Isinasara ang modal popup at ibinabalik sa normal na page view.
   */
  function closePoster() {
    if (posterModal) {
      posterModal.classList.remove('active'); // Itinatago ang modal overlay
    }
  }

  // FUNCTION: Maglagay ng click listener sa bawat poster para mag-trigger ng popup
  posterTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const imgSrc = trigger.getAttribute('data-img'); // Kunin ang path ng poster
      openPoster(imgSrc);
    });
  });

  // FUNCTION: Isara ang modal kapag pinindot ang Close button (X)
  if (closePosterModal) {
    closePosterModal.addEventListener('click', closePoster);
  }

  // FUNCTION: Isara ang modal kapag pinindot ang madilim na background sa labas ng poster
  if (posterModal) {
    posterModal.addEventListener('click', (e) => {
      if (e.target === posterModal) {
        closePoster();
      }
    });

    // FUNCTION: Accessibility shortcut - isara ang modal kapag pinindot ang 'Escape' key sa keyboard
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && posterModal.classList.contains('active')) {
        closePoster();
      }
    });
  }


  // ============================================================================
  // SECTION 5: GALLERY IMAGE CAROUSEL / SLIDER
  // Function: Pinapagalaw ang mga larawan sa Gallery pakaliwa at pakanan
  // gamit ang Left (<) at Right (>) arrow buttons, dot indicators,
  // keyboard arrow keys, at touch swipe sa mobile.
  // ============================================================================
  const galleryTrack = document.getElementById('galleryTrack');
  const galleryPrevBtn = document.getElementById('galleryPrevBtn');
  const galleryNextBtn = document.getElementById('galleryNextBtn');
  const galleryDots = document.querySelectorAll('.gallery-dot');
  const gallerySlides = document.querySelectorAll('.gallery-slide');
  const galleryView = document.getElementById('gallery-view');

  if (galleryTrack && gallerySlides.length > 0) {
    let currentSlide = 0; // Index ng kasalukuyang slide (nagsisimula sa 0)
    const totalSlides = gallerySlides.length;

    /**
     * FUNCTION: goToSlide(index)
     * Parameter: index (numero ng slide na pupuntahan)
     * Layunin: Nag-uupdate ng horizontal position ng track gamit ang translateX()
     * at ina-update ang active dot indicator sa ibaba.
     */
    function goToSlide(index) {
      // Loop pabalik sa dulo o simula kung lumampas sa bilang ng slides
      if (index < 0) {
        currentSlide = totalSlides - 1;
      } else if (index >= totalSlides) {
        currentSlide = 0;
      } else {
        currentSlide = index;
      }

      // I-slide ang track pakaliwa base sa currentSlide * 100%
      galleryTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

      // I-update ang active indicator dot
      galleryDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    // FUNCTION: Kapag pinindot ang Kaliwa (<) button, pumunta sa nakaraang slide
    if (galleryPrevBtn) {
      galleryPrevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        goToSlide(currentSlide - 1);
      });
    }

    // FUNCTION: Kapag pinindot ang Kanan (>) button, pumunta sa susunod na slide
    if (galleryNextBtn) {
      galleryNextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        goToSlide(currentSlide + 1);
      });
    }

    // FUNCTION: Kapag pinindot ang alinmang dot indicator sa ibaba
    galleryDots.forEach(dot => {
      dot.addEventListener('click', () => {
        const targetIndex = parseInt(dot.getAttribute('data-slide'), 10);
        if (!isNaN(targetIndex)) {
          goToSlide(targetIndex);
        }
      });
    });

    // FUNCTION: Keyboard navigation (Left/Right Arrow keys) kapag nasa Gallery tab
    document.addEventListener('keydown', (e) => {
      if (galleryView && galleryView.classList.contains('active') && (!posterModal || !posterModal.classList.contains('active'))) {
        if (e.key === 'ArrowLeft') {
          goToSlide(currentSlide - 1);
        } else if (e.key === 'ArrowRight') {
          goToSlide(currentSlide + 1);
        }
      }
    });

    // FUNCTION: Touch swipe support para sa cellphone at tablet
    let touchStartX = 0;
    galleryTrack.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    galleryTrack.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          goToSlide(currentSlide + 1); // Swipe left -> Susunod na slide
        } else {
          goToSlide(currentSlide - 1); // Swipe right -> Nakaraang slide
        }
      }
    }, { passive: true });
  }

});
