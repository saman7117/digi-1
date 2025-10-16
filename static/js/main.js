// ==========================================================================
// دیجیتال آرا - جاوا اسکریپت اصلی
// ==========================================================================

// Simple mobile detection
const isMobile =
  window.innerWidth <= 768 ||
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );

// DOM Elements
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const backToTop = document.getElementById("back-to-top");
const loader = document.getElementById("loader");
const contactForm = document.getElementById("contact-form");
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(
  ".project-card-extended, .project-card"
);
const statNumbers = document.querySelectorAll(".stat-number");

// Custom Cursor
const cursor = document.querySelector(".cursor");
const cursorFollower = document.querySelector(".cursor-follower");

// Custom Cursor Movement
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let followerX = 0;
let followerY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Smooth cursor animation
function animateCursor() {
  // Main cursor follows mouse immediately
  cursorX += (mouseX - cursorX) * 0.9;
  cursorY += (mouseY - cursorY) * 0.9;

  // Follower has delay
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;

  if (cursor) {
    cursor.style.transform = `translate(${cursorX - 4}px, ${cursorY - 4}px)`;
  }

  if (cursorFollower) {
    cursorFollower.style.transform = `translate(${followerX - 15}px, ${
      followerY - 15
    }px)`;
  }

  requestAnimationFrame(animateCursor);
}

// Start cursor animation if cursors exist
if (cursor && cursorFollower) {
  animateCursor();

  // Hide cursor on mobile
  if (isMobile) {
    cursor.style.display = "none";
    cursorFollower.style.display = "none";
  }
}

// Cursor hover effects
document
  .querySelectorAll("a, button, .project-card, .service-card")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      if (cursorFollower) {
        cursorFollower.style.transform += " scale(1.5)";
        cursorFollower.style.borderColor = "#6366f1";
      }
    });

    el.addEventListener("mouseleave", () => {
      if (cursorFollower) {
        cursorFollower.style.transform = cursorFollower.style.transform.replace(
          " scale(1.5)",
          ""
        );
        cursorFollower.style.borderColor = "#6366f1";
      }
    });
  });

// Navbar Scroll Effect
let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  const currentScrollY = window.scrollY;

  if (navbar) {
    if (currentScrollY > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Hide/show navbar on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 500) {
      navbar.style.transform = "translateY(-100%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }
  }

  lastScrollY = currentScrollY;

  // Back to top button
  if (backToTop) {
    if (currentScrollY > 500) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  }

  // Parallax effect for hero shapes - Disabled on mobile
  if (!isMobile) {
    const shapes = document.querySelectorAll(".floating-shapes .shape");
    shapes.forEach((shape, index) => {
      const speed = 0.5 + index * 0.1;
      const yPos = -(currentScrollY * speed);
      shape.style.transform = `translateY(${yPos}px)`;
    });

    // Scroll animations - Disabled on mobile
    handleScrollAnimations();
  }
});

// Mobile Navigation Toggle
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
    document.body.style.overflow = navMenu.classList.contains("active")
      ? "hidden"
      : "";
  });
}

// Close mobile menu when clicking on link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navToggle && navMenu) {
      navToggle.classList.remove("active");
      navMenu.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const targetId = link.getAttribute("href").substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 70; // Account for fixed navbar

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// Active Navigation Link
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const scrollPosition = window.scrollY + 100;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

// Only update active nav on desktop to reduce mobile scroll processing
if (!isMobile) {
  window.addEventListener("scroll", updateActiveNavLink);
}

// Back to Top Functionality
if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Projects Filter with Reordering
if (filterBtns.length > 0 && projectCards.length > 0) {
  const projectsGrid =
    document.querySelector(".projects-grid-extended") ||
    document.querySelector(".projects-grid");
  const originalOrder = Array.from(projectCards);

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all buttons
      filterBtns.forEach((b) => b.classList.remove("active"));
      // Add active class to clicked button
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      // Create arrays for matched and unmatched items
      const matchedCards = [];
      const unmatchedCards = [];

      originalOrder.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (filterValue === "all" || cardCategory === filterValue) {
          matchedCards.push(card);
        } else {
          unmatchedCards.push(card);
        }
      });

      // Update project count if element exists
      const projectCount = document.getElementById("project-count");
      if (projectCount) {
        projectCount.textContent = matchedCards.length;
      }

      // Animate out all cards first
      projectCards.forEach((card, index) => {
        setTimeout(() => {
          card.style.opacity = "0";
          card.style.transform = "scale(0.95) translateY(20px)";
        }, index * 50);
      });

      // Reorder and animate in after delay
      setTimeout(() => {
        // Clear the grid
        if (projectsGrid) {
          projectsGrid.innerHTML = "";

          // Add matched cards first, then unmatched
          [...matchedCards, ...unmatchedCards].forEach((card, index) => {
            projectsGrid.appendChild(card);

            // Add visual distinction for filtered items
            if (filterValue !== "all" && !matchedCards.includes(card)) {
              card.style.opacity = "0.4";
              card.style.transform = "scale(0.95)";
              card.style.filter = "grayscale(50%)";
            } else {
              card.style.opacity = "1";
              card.style.transform = "scale(1)";
              card.style.filter = "none";
            }

            // Stagger animation
            setTimeout(() => {
              card.style.transition = "all 0.4s ease";
              card.style.transform = "scale(1) translateY(0)";
            }, index * 80);
          });
        }
      }, 300);
    });
  });
}

// Animated Counter
function animateCounter(element) {
  const target = parseInt(element.getAttribute("data-count"));
  const duration = 2000; // 2 seconds
  const step = target / (duration / 16); // 60 FPS
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      element.textContent =
        target + (element.textContent.includes("%") ? "%" : "");
      clearInterval(timer);
    } else {
      element.textContent =
        Math.floor(current) + (element.textContent.includes("%") ? "%" : "");
    }
  }, 16);
}

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      // Animate counters when stats section is visible
      if (entry.target.classList.contains("about-stats")) {
        const counters = entry.target.querySelectorAll(".stat-number");
        counters.forEach((counter, index) => {
          setTimeout(() => {
            animateCounter(counter);
          }, index * 200);
        });
      }

      // Stagger animation for cards
      if (
        entry.target.classList.contains("services-grid") ||
        entry.target.classList.contains("projects-grid")
      ) {
        const cards = entry.target.children;
        Array.from(cards).forEach((card, index) => {
          setTimeout(() => {
            card.classList.add("visible");
          }, index * 100);
        });
      }
    }
  });
}, observerOptions);

// Scroll Animations
function handleScrollAnimations() {
  const animatedElements = document.querySelectorAll(
    ".fade-in, .slide-right, .slide-left"
  );

  animatedElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add("visible");
    }
  });
}

// Initialize scroll animations on page load
document.addEventListener("DOMContentLoaded", () => {
  // Add animation classes to elements
  const sections = document.querySelectorAll("section");
  sections.forEach((section, index) => {
    if (index % 2 === 0) {
      section.classList.add("fade-in");
    } else {
      section.classList.add("slide-right");
    }
    observer.observe(section);
  });

  // Add stagger animations to cards
  document.querySelectorAll(".about-card").forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
    card.classList.add("fade-in");
    observer.observe(card);
  });

  document.querySelectorAll(".service-card").forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.classList.add("slide-left");
    observer.observe(card);
  });

  document.querySelectorAll(".project-card").forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.classList.add("fade-in");
    observer.observe(card);
  });

  // Observe stats for counter animation
  const statsSection = document.querySelector(".about-stats");
  if (statsSection) {
    observer.observe(statsSection);
  }

  handleScrollAnimations();
});

// Notification System
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <i class="fas fa-${
          type === "success" ? "check-circle" : "exclamation-circle"
        }"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${
          type === "success" ? "var(--success-color)" : "var(--error-color)"
        };
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-lg);
        display: flex;
        align-items: center;
        gap: 0.5rem;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Close button
  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: 0.5rem;
    `;

  closeBtn.addEventListener("click", () => {
    notification.style.transform = "translateX(400px)";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  });

  // Auto remove
  setTimeout(() => {
    if (document.body.contains(notification)) {
      notification.style.transform = "translateX(400px)";
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }
  }, 5000);
}

// Floating Animation for Hero Cards
function animateFloatingCards() {
  const cards = document.querySelectorAll(".floating-card");

  cards.forEach((card, index) => {
    const delay = index * 1000; // Stagger the animations
    const duration = 3000 + index * 500; // Different durations

    setInterval(() => {
      card.style.transform = `translateY(-20px) rotate(${
        Math.random() * 4 - 2
      }deg)`;

      setTimeout(() => {
        card.style.transform = `translateY(0px) rotate(0deg)`;
      }, 1000);
    }, duration);
  });
}

// Initialize floating cards animation after page load
window.addEventListener("load", () => {
  setTimeout(animateFloatingCards, 3000);
});

// Typing Effect for Hero Title
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Parallax Effect for Background Elements - Disabled on mobile
if (!isMobile) {
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll(".parallax");

    parallaxElements.forEach((element) => {
      const speed = element.dataset.speed || 0.5;
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  });
}

// Image Lazy Loading
function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add("loaded");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener("DOMContentLoaded", lazyLoadImages);

// Smooth reveal animation for elements
function revealElements() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      element.classList.add("active");
    }
  });
}

// Only add scroll reveal on desktop
if (!isMobile) {
  window.addEventListener("scroll", revealElements);
}

// Add reveal class to elements that should animate in
document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(
    ".about-card, .service-card, .project-card, .contact-item"
  );
  animateElements.forEach((el) => el.classList.add("reveal"));
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Apply throttling to scroll events
window.addEventListener(
  "scroll",
  throttle(() => {
    updateActiveNavLink();
    revealElements();
  }, 16)
); // ~60fps

// Page visibility API for performance
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    // Pause animations when page is not visible
    document.body.style.animationPlayState = "paused";
  } else {
    // Resume animations when page becomes visible
    document.body.style.animationPlayState = "running";
  }
});

// Error handling for missing elements
function safelyExecute(fn) {
  try {
    fn();
  } catch (error) {
    console.warn("Non-critical error:", error.message);
  }
}

// Initialize everything safely
document.addEventListener("DOMContentLoaded", () => {
  safelyExecute(() => {
    // All initialization code here
    console.log("Digital Ara website loaded successfully!");
  });
});

// Social media sharing
function shareOnSocial(
  platform,
  url = window.location.href,
  text = "دیجیتال آرا - تجربه دیجیتال منحصر به فرد"
) {
  const shareUrls = {
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
      url
    )}&text=${encodeURIComponent(text)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      url
    )}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(
      url
    )}&text=${encodeURIComponent(text)}`,
  };

  if (shareUrls[platform]) {
    window.open(shareUrls[platform], "_blank", "width=600,height=400");
  }
}

// Add to global scope for potential use
window.digitalAra = {
  showNotification,
  shareOnSocial,
  typeWriter,
};

// ==========================================================================
// Stats Counter Animation
// ==========================================================================
function animateStats() {
  const statNumbers = document.querySelectorAll(".stat-number");

  const observerOptions = {
    threshold: 0.7,
    rootMargin: "0px 0px -100px 0px",
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const finalValue = parseInt(target.getAttribute("data-count")) || 0;
        const suffix = target.getAttribute("data-suffix") || "";
        const originalText = target.textContent;

        // Handle special cases like "24/7"
        if (originalText === "24/7") {
          return; // Don't animate this one
        }

        // Reset to 0 first
        target.textContent = "0" + suffix;

        // Animate the number
        let currentValue = 0;
        const increment = finalValue / 60; // 60 frames for smooth animation
        const duration = 2000; // 2 seconds
        const stepTime = duration / 60;

        const timer = setInterval(() => {
          currentValue += increment;

          if (currentValue >= finalValue) {
            // Add appropriate suffix based on original content
            let displayText = finalValue.toString();
            if (originalText.includes("+") || suffix === "+") {
              displayText += "+";
            } else if (originalText.includes("%") || suffix === "%") {
              displayText += "%";
            } else if (suffix) {
              displayText += suffix;
            }
            target.textContent = displayText;
            clearInterval(timer);
          } else {
            let displayText = Math.floor(currentValue).toString();
            if (suffix && !suffix.includes("+") && !suffix.includes("%")) {
              displayText += suffix;
            }
            target.textContent = displayText;
          }
        }, stepTime);

        // Stop observing this element
        statsObserver.unobserve(target);
      }
    });
  }, observerOptions);

  statNumbers.forEach((stat) => {
    statsObserver.observe(stat);
  });
}

// ==========================================================================
// Services Tabs (for services.html)
// ==========================================================================
function initServicesTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  if (tabButtons.length === 0) return;

  function showTab(targetTab) {
    // Remove active class from all buttons and panels
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    tabPanels.forEach((panel) => panel.classList.remove("active"));

    // Add active class to clicked button
    const activeButton = document.querySelector(`[data-tab="${targetTab}"]`);
    const activePanel = document.getElementById(targetTab);

    if (activeButton && activePanel) {
      activeButton.classList.add("active");
      activePanel.classList.add("active");
    }
  }

  // Add click event listeners
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetTab = button.getAttribute("data-tab");
      showTab(targetTab);
    });
  });
}

// ==========================================================================
// صفحه تماس - FAQ Functionality
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    if (question) {
      question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Close all other FAQ items
        faqItems.forEach((otherItem) => {
          if (otherItem !== item) {
            otherItem.classList.remove("active");
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove("active");
        } else {
          item.classList.add("active");
        }
      });
    }
  });
});

// ==========================================================================
// Contact Form Enhancement
// ==========================================================================
function enhanceContactForm() {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());

    // Basic validation
    const requiredFields = [
      "firstName",
      "lastName",
      "email",
      "phone",
      "service",
      "message",
    ];
    const missingFields = requiredFields.filter(
      (field) => !data[field]?.trim()
    );

    if (missingFields.length > 0) {
      showNotification("لطفاً تمام فیلدهای اجباری را پر کنید", "error");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      showNotification("لطفاً ایمیل معتبر وارد کنید", "error");
      return;
    }

    // Phone validation
    const phoneRegex = /^[0-9+\-\s()]{6,15}$/;
    if (!phoneRegex.test(data.phone)) {
      showNotification("شماره تماس معتبر نیست.", "error");
      return;
    }

    // UI feedback
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i> در حال ارسال...';
    submitBtn.disabled = true;

    try {
      const response = await fetch("/contact", {
        method: "POST",
        body: formData,
        headers: { "X-Requested-With": "XMLHttpRequest" },
      });

      const result = await response.json();

      if (result.status === "success") {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> ارسال شد';
        submitBtn.style.background = "var(--success-color)";
        showNotification("پیام شما با موفقیت ارسال شد!", "success");
        contactForm.reset();
      } else {
        submitBtn.innerHTML = '<i class="fas fa-times"></i> خطا در ارسال';
        submitBtn.style.background = "var(--error-color)";
        showNotification("خطا در ارسال پیام. لطفاً دوباره تلاش کنید.", "error");
      }
    } catch (error) {
      console.error(error);
      submitBtn.innerHTML = '<i class="fas fa-times"></i> خطا در ارسال';
      submitBtn.style.background = "var(--error-color)";
      showNotification("خطا در ارسال پیام. لطفاً دوباره تلاش کنید.", "error");
    } finally {
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = "";
        submitBtn.disabled = false;
      }, 3000);
    }
  });
}

// ==========================================================================
// Page-specific URL handling for projects filter
// ==========================================================================
function handleProjectsFilter() {
  // Check if we're on projects page and have filter parameter
  const urlParams = new URLSearchParams(window.location.search);
  const filterParam = urlParams.get("filter");

  if (filterParam && window.location.pathname.includes("projects.html")) {
    // Wait a bit for page to load then apply filter
    setTimeout(() => {
      const filterButton = document.querySelector(
        `[data-filter="${filterParam}"]`
      );
      if (filterButton) {
        filterButton.click();
      }
    }, 500);
  }
}

// ==========================================================================
// Initialize everything when DOM is loaded
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // All your original initialization code
  safelyExecute(() => {
    animateStats();
    initServicesTabs();
    enhanceContactForm(); // Using the enhanced AJAX version
    handleProjectsFilter();
  });
});
// ==========================================================================
// صفحه خدمات - Interactive Tabs
// ==========================================================================

// Services Tabs Functionality
document.addEventListener("DOMContentLoaded", () => {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function switchTab(targetTab) {
    // Remove active class from all buttons and panels
    tabBtns.forEach((btn) => btn.classList.remove("active"));
    tabPanels.forEach((panel) => panel.classList.remove("active"));

    // Add active class to clicked button
    const activeBtn = document.querySelector(`[data-tab="${targetTab}"]`);
    if (activeBtn) {
      activeBtn.classList.add("active");
    }

    // Show corresponding panel
    const activePanel = document.getElementById(targetTab);
    if (activePanel) {
      activePanel.classList.add("active");
    }
  }

  // Add click event listeners to tab buttons
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");
      switchTab(targetTab);
    });
  });
});

// ==========================================================================
// Chart Animations for SEO Section
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const chartBars = document.querySelectorAll(".bar");

  // Animate chart bars when they come into view
  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -100px 0px",
  };

  const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bars = entry.target.querySelectorAll(".bar");
        bars.forEach((bar, index) => {
          setTimeout(() => {
            bar.style.setProperty("--final-height", bar.style.height);
            bar.style.animation = "growUp 1s ease-out forwards";
          }, index * 200);
        });
      }
    });
  }, observerOptions);

  const seoChart = document.querySelector(".seo-chart");
  if (seoChart) {
    chartObserver.observe(seoChart);
  }
});

// ==========================================================================
// URL Parameters for Project Filtering
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // Check for filter parameter in URL (for services page links)
  const urlParams = new URLSearchParams(window.location.search);
  const filterParam = urlParams.get("filter");

  if (filterParam) {
    // If on projects page, apply the filter
    const filterBtn = document.querySelector(`[data-filter="${filterParam}"]`);
    if (filterBtn) {
      setTimeout(() => {
        filterBtn.click();
      }, 500);
    }
  }
});

// ==========================================================================
// Enhanced Animations for New Sections
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // Animate service quick items
  const serviceQuickItems = document.querySelectorAll(".service-quick");

  serviceQuickItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
    item.classList.add("animate-fade-in-up");
  });

  // Animate teaser features
  const teaserFeatures = document.querySelectorAll(".teaser-features .feature");

  teaserFeatures.forEach((feature, index) => {
    feature.style.animationDelay = `${index * 0.2}s`;
    feature.classList.add("animate-fade-in-right");
  });
});

// Add CSS animation classes
const style = document.createElement("style");
style.textContent = `
  .animate-fade-in-up {
    opacity: 0;
    transform: translateY(30px);
    animation: fadeInUp 0.6s ease-out forwards;
  }
  
  .animate-fade-in-right {
    opacity: 0;
    transform: translateX(-30px);
    animation: fadeInRight 0.6s ease-out forwards;
  }
  
  @keyframes fadeInUp {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fadeInRight {
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
`;
document.head.appendChild(style);
