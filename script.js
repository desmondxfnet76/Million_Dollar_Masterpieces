// Smooth scroll to section
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    const navHeight = document.querySelector(".navbar").offsetHeight;
    const targetPosition = element.offsetTop - navHeight - 20;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  }
}

// Initialize page
document.addEventListener("DOMContentLoaded", function () {
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      scrollToSection(targetId);
    });
  });

  // Form validation and submission
  const purchaseForm = document.getElementById("purchaseForm");
  const formError = document.getElementById("formError");
  const formSuccess = document.getElementById("formSuccess");

  if (purchaseForm) {
    purchaseForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Clear previous messages
      formError.classList.remove("show");
      formSuccess.classList.remove("show");
      formError.textContent = "";

      // Get form values
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const artwork = document.getElementById("artwork").value;
      const offer = document.getElementById("offer").value.trim();

      // Validation
      const errors = [];

      if (!name) {
        errors.push("Please enter your name");
      }

      if (!email) {
        errors.push("Please enter your email");
      } else if (!isValidEmail(email)) {
        errors.push("Please enter a valid email address");
      }

      if (!artwork) {
        errors.push("Please select an artwork");
      }

      if (!offer) {
        errors.push("Please enter your offer");
      }

      // Show errors or success
      if (errors.length > 0) {
        formError.innerHTML =
          "<strong>Oops!</strong><br>" + errors.join("<br>");
        formError.classList.add("show");
        formError.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        showSuccess();
      }
    });
  }

  // Email validation
  function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }

  // Show success message
  function showSuccess() {
    formSuccess.innerHTML =
      "<strong>🎉 Awesome!</strong><br>" +
      "Jaysen got your message! He'll respond as soon as he finishes his homework " +
      "(or sneaks in some drawing time). Check your email for confirmation!";
    formSuccess.classList.add("show");
    formSuccess.scrollIntoView({ behavior: "smooth", block: "center" });

    // Reset form after 2 seconds
    setTimeout(function () {
      purchaseForm.reset();
    }, 2000);
  }

  // Animate gallery items on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe gallery items
  const galleryItems = document.querySelectorAll(".gallery-item");
  galleryItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(30px)";
    item.style.transition = `opacity 0.6s ease ${
      index * 0.1
    }s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(item);
  });

  // Observe reason cards
  const reasonCards = document.querySelectorAll(".reason-card");
  reasonCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = `opacity 0.6s ease ${
      index * 0.15
    }s, transform 0.6s ease ${index * 0.15}s`;
    observer.observe(card);
  });

  // Add to cart button functionality
  const addToCartButtons = document.querySelectorAll(".btn-small");
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      // Get artwork title
      const artworkTitle =
        this.closest(".artwork-info").querySelector(
          ".artwork-title"
        ).textContent;

      // Show fun alert
      showCartAlert(artworkTitle);

      // Scroll to contact form
      setTimeout(() => {
        scrollToSection("contact");
      }, 1500);
    });
  });

  function showCartAlert(artworkTitle) {
    // Create alert element
    const alert = document.createElement("div");
    alert.className = "cart-alert";
    alert.innerHTML = `
            <div class="cart-alert-content">
                <span class="cart-icon">🛒</span>
                <p><strong>Nice choice!</strong><br>Scroll down to make an offer on "${artworkTitle}"</p>
            </div>
        `;

    // Add styles
    alert.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #FFD93D, #F6B93B);
            color: #2C3E50;
            padding: 20px 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 3s;
            font-family: 'Fredoka', sans-serif;
        `;

    document.body.appendChild(alert);

    // Remove after animation
    setTimeout(() => {
      alert.remove();
    }, 3500);
  }

  // Add slide animations to CSS
  const style = document.createElement("style");
  style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        .cart-alert-content {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .cart-icon {
            font-size: 32px;
        }
        
        .cart-alert p {
            margin: 0;
            font-size: 16px;
            line-height: 1.4;
        }
    `;
  document.head.appendChild(style);

  // Parallax effect for floating art
  window.addEventListener("scroll", function () {
    const scrolled = window.pageYOffset;
    const floatingCards = document.querySelectorAll(".art-card");

    floatingCards.forEach((card, index) => {
      const speed = (index + 1) * 0.1;
      card.style.transform = `translateY(${scrolled * speed}px) rotate(-10deg)`;
    });
  });

  // Add hover effect to artwork frames
  const artworkFrames = document.querySelectorAll(".artwork-frame");
  artworkFrames.forEach((frame) => {
    frame.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) rotate(2deg)";
    });

    frame.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) rotate(0deg)";
    });
  });

  // Fun cursor effect for buttons
  const buttons = document.querySelectorAll(".btn, .btn-small");
  buttons.forEach((button) => {
    button.addEventListener("mouseenter", function () {
      this.style.cursor = "pointer";
    });
  });

  // Load more button functionality
  const loadMoreBtn = document.querySelector(".gallery-footer .btn-outline");
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", function () {
      // Create temporary alert
      const alert = document.createElement("div");
      alert.textContent =
        "🎨 More masterpieces coming soon! Jaysen is still drawing! 🖍️";
      alert.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(135deg, #FF6B6B, #F6416C);
                color: white;
                padding: 30px 50px;
                border-radius: 20px;
                font-size: 20px;
                font-weight: 700;
                box-shadow: 0 15px 50px rgba(0,0,0,0.3);
                z-index: 10000;
                animation: fadeInScale 0.5s ease;
                font-family: 'Fredoka', sans-serif;
            `;

      document.body.appendChild(alert);

      setTimeout(() => {
        alert.style.animation = "fadeOutScale 0.5s ease";
        setTimeout(() => alert.remove(), 500);
      }, 2500);
    });
  }

  // Add scale animations
  const scaleStyle = document.createElement("style");
  scaleStyle.textContent = `
        @keyframes fadeInScale {
            from {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
        }
        
        @keyframes fadeOutScale {
            from {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            to {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
        }
    `;
  document.head.appendChild(scaleStyle);
});

// Add keyboard navigation
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    // Close any alerts
    const alerts = document.querySelectorAll(".cart-alert");
    alerts.forEach((alert) => alert.remove());
  }
});

// Prevent form submission on enter key (except in textarea)
document.addEventListener("keypress", function (e) {
  if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
    const form = e.target.closest("form");
    if (form && form.id === "purchaseForm") {
      e.preventDefault();
    }
  }
});
