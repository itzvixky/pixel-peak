document.addEventListener("DOMContentLoaded", function () {
  // --- DOM References ---
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  const openQuoteBtns = document.querySelectorAll(
    "#openQuote, #openQuote2, #openQuote3"
  );
  const quoteModal = document.getElementById("quoteModal");
  const closeModalBtn = document.getElementById("closeModal");
  const modalWhatsapp = document.getElementById("modalWhatsapp");
  const quoteForm = document.getElementById("quoteForm");
  const sendWhatsappBtn = document.getElementById("sendWhatsapp");
  const yearEl = document.getElementById("year");
  const backToTopBtn = document.querySelector(".back-to-top");
  const testimonialPrev = document.querySelector(".testimonial-prev");
  const testimonialNext = document.querySelector(".testimonial-next");
  const testimonialDots = document.querySelectorAll(".dot");
  const testimonials = document.querySelectorAll(".testimonial");
  const viewProjectBtns = document.querySelectorAll(".view-project");

  // Your WhatsApp target
  const TARGET_WHATSAPP = "918248424869"; // in international format without '+'

  // --- Initialize ---
  yearEl.textContent = new Date().getFullYear();

  // --- Mobile Menu Toggle ---
  mobileMenuToggle.addEventListener("click", function () {
    const isExpanded = this.getAttribute("aria-expanded") === "true";
    this.setAttribute("aria-expanded", !isExpanded);
    mainNav.classList.toggle("active");
    document.body.style.overflow = isExpanded ? "auto" : "hidden";
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 768) {
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        mainNav.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    });
  });

  // --- Modal Functions ---
  function openModal() {
    quoteModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    quoteModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "auto";
  }

  // Open modal
  openQuoteBtns.forEach((btn) => {
    btn.addEventListener("click", openModal);
  });

  // Close modal
  closeModalBtn.addEventListener("click", closeModal);

  // Close when clicking outside
  quoteModal.addEventListener("click", function (e) {
    if (e.target === this || e.target.classList.contains("modal-overlay")) {
      closeModal();
    }
  });

  // Close with Escape key
  document.addEventListener("keydown", function (e) {
    if (
      e.key === "Escape" &&
      quoteModal.getAttribute("aria-hidden") === "false"
    ) {
      closeModal();
    }
  });

  // --- Form Helpers ---
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function validatePhone(phone) {
    const re = /^[0-9]{10,15}$/;
    return re.test(phone);
  }

  // Helper: open whatsapp with prefilled message
  function openWhatsApp(number, text) {
    const txt = encodeURIComponent(text);
    const url = `https://wa.me/${encodeURIComponent(number)}?text=${txt}`;
    window.open(url, "_blank");
  }

  /* Modal WhatsApp button */
  modalWhatsapp.addEventListener("click", function () {
    const name = document.getElementById("m_name").value.trim();
    const email = document.getElementById("m_email").value.trim();
    const phone = document.getElementById("m_phone").value.trim();
    const service =
      document.getElementById("m_service").value.trim() || "Not specified";
    const message = document.getElementById("m_message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill name, email and message to send via WhatsApp.");
      return;
    }

    const text = `Quote request from ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\n${message}`;
    openWhatsApp(TARGET_WHATSAPP, text);
    closeModal();
  });

  /* Contact page whatsapp */
  sendWhatsappBtn.addEventListener("click", function () {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const business = document.getElementById("business").value.trim();
    const service =
      document.getElementById("service").value.trim() || "Not specified";
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill name, email and message to send via WhatsApp.");
      return;
    }

    const text = `Quote request from ${name}\nEmail: ${email}\nBusiness: ${business}\nService: ${service}\n\n${message}`;
    openWhatsApp(TARGET_WHATSAPP, text);
  });

  // --- Testimonial Slider ---
  let currentTestimonial = 0;

  function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
      testimonial.classList.toggle("active", i === index);
    });

    testimonialDots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    currentTestimonial = index;
  }

  testimonialPrev.addEventListener("click", function () {
    let newIndex = currentTestimonial - 1;
    if (newIndex < 0) newIndex = testimonials.length - 1;
    showTestimonial(newIndex);
  });

  testimonialNext.addEventListener("click", function () {
    let newIndex = currentTestimonial + 1;
    if (newIndex >= testimonials.length) newIndex = 0;
    showTestimonial(newIndex);
  });

  testimonialDots.forEach((dot, index) => {
    dot.addEventListener("click", function () {
      showTestimonial(index);
    });
  });

  // Initialize first testimonial
  showTestimonial(0);

  // --- Back to Top Button ---
  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // --- Portfolio Project View ---
  viewProjectBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      alert("Project details would be shown here in a full implementation.");
    });
  });

  // --- Smooth Scrolling for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  // --- Intersection Observer for Animations ---
  const animateElements = document.querySelectorAll(
    ".section, .service-card, .portfolio-item"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate");
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    }
  );

  animateElements.forEach((element) => {
    observer.observe(element);
  });

  const fixedQuoteBtn = document.getElementById("fixedOpenQuote");
  fixedQuoteBtn.addEventListener("click", openModal);
});
