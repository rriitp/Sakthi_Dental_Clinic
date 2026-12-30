// Sakthi Dental Clinic — Client-Side JavaScript (public/js/script.js)
// Clean Vanilla JS interactions for all pages

document.addEventListener("DOMContentLoaded", function () {
  setupHeaderScroll();
  setupMobileMenuAutoClose();
  setupScrollReveal();
  setupImageFallbacks();
  setupBackToTop();
  setupAppointmentModal();
  setupTreatmentsCatalog();
  setupFaqPage();
  setupContactForm();
});

// 1. Add shadow to sticky header on scroll
function setupHeaderScroll() {
  const header = document.querySelector(".clinic-header");
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 12) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// 2. Close mobile menu automatically when user clicks a nav link or CTA
function setupMobileMenuAutoClose() {
  const mobileDrawer = document.getElementById("mobileNavDrawer");
  if (!mobileDrawer || !window.bootstrap) return;

  const links = mobileDrawer.querySelectorAll("a, button[data-appointment-trigger]");
  for (const link of links) {
    link.addEventListener("click", function () {
      const bsCollapse = window.bootstrap.Collapse.getInstance(mobileDrawer);
      if (bsCollapse) {
        bsCollapse.hide();
      }
    });
  }
}

// 3. Smooth scroll-reveal animations using IntersectionObserver
function setupScrollReveal() {
  const revealBlocks = document.querySelectorAll("[data-reveal]");
  if (revealBlocks.length === 0) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    for (const block of revealBlocks) {
      block.classList.add("is-visible");
    }
    return;
  }

  for (const block of revealBlocks) {
    block.classList.add("reveal-fade");
  }

  const observer = new IntersectionObserver(
    function (entries, obs) {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  for (const block of revealBlocks) {
    observer.observe(block);
  }
}

// 4. Safe fallback if any image fails to load
function setupImageFallbacks() {
  const images = document.querySelectorAll("img");
  for (const img of images) {
    img.addEventListener("error", function () {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "true";

      const altText = img.getAttribute("alt") || "Sakthi Dental Clinic";
      const fallbackBox = document.createElement("div");
      fallbackBox.className = "img-fallback-box";
      fallbackBox.setAttribute("role", "img");
      fallbackBox.setAttribute("aria-label", altText);

      const icon = document.createElement("i");
      icon.className = "bi bi-heart-pulse fs-2 mb-2";
      icon.setAttribute("aria-hidden", "true");

      const label = document.createElement("span");
      label.className = "font-display fw-semibold";
      label.textContent = altText;

      fallbackBox.appendChild(icon);
      fallbackBox.appendChild(label);
      img.replaceWith(fallbackBox);
    });
  }
}

// 5. Back-to-top button visibility and click action
function setupBackToTop() {
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (!backToTopBtn) return;

  function toggleButton() {
    if (window.scrollY > 360) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  }

  window.addEventListener("scroll", toggleButton, { passive: true });
  toggleButton();

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 6. Appointment Modal (validation + Express POST /appointments)
function setupAppointmentModal() {
  const modalEl = document.getElementById("appointmentModal");
  const triggers = document.querySelectorAll("[data-appointment-trigger]");
  if (!modalEl || triggers.length === 0) return;

  const bsModal = window.bootstrap ? new window.bootstrap.Modal(modalEl) : null;
  const form = document.getElementById("appointmentModalForm");
  const successBox = document.getElementById("appointmentSuccessBox");
  const treatmentSelect = document.getElementById("apptTreatment");
  const nameInput = document.getElementById("apptName");
  const phoneInput = document.getElementById("apptPhone");
  const dateInput = document.getElementById("apptDate");
  const notesInput = document.getElementById("apptNotes");
  const confirmName = document.getElementById("apptConfirmName");
  const confirmPhone = document.getElementById("apptConfirmPhone");

  for (const btn of triggers) {
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      const chosenTreatment = btn.getAttribute("data-treatment");

      if (form) {
        form.reset();
        form.classList.remove("d-none");
        const invalidFields = form.querySelectorAll(".is-invalid");
        for (const field of invalidFields) {
          field.classList.remove("is-invalid");
        }
      }
      if (successBox) {
        successBox.classList.add("d-none");
      }

      if (chosenTreatment && treatmentSelect) {
        for (const opt of treatmentSelect.options) {
          if (opt.value === chosenTreatment) {
            treatmentSelect.value = chosenTreatment;
            break;
          }
        }
      }

      if (bsModal) {
        bsModal.show();
      }
    });
  }

  if (form) {
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      let isValid = true;

      if (!nameInput.value.trim()) {
        nameInput.classList.add("is-invalid");
        isValid = false;
      } else {
        nameInput.classList.remove("is-invalid");
      }

      const cleanPhone = phoneInput.value.replace(/[\s\-()]/g, "");
      if (!/^\+?\d{8,15}$/.test(cleanPhone)) {
        phoneInput.classList.add("is-invalid");
        isValid = false;
      } else {
        phoneInput.classList.remove("is-invalid");
      }

      if (!isValid) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const res = await fetch("/appointments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patientName: nameInput.value.trim(),
            phone: phoneInput.value.trim(),
            preferredDate: dateInput ? dateInput.value : "",
            treatment: treatmentSelect ? treatmentSelect.value : "General Dental Consultation",
            notes: notesInput ? notesInput.value.trim() : "",
          }),
        });

        if (!res.ok) {
          throw new Error("Unable to submit appointment");
        }

        if (confirmName) confirmName.textContent = nameInput.value.trim();
        if (confirmPhone) confirmPhone.textContent = phoneInput.value.trim();
        form.classList.add("d-none");
        if (successBox) successBox.classList.remove("d-none");
      } catch (err) {
        phoneInput.classList.add("is-invalid");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
}

// 7. Treatments Page: Category filter, search input, Read More toggle, and hash deep-link
function setupTreatmentsCatalog() {
  const grid = document.getElementById("treatmentsGrid");
  if (!grid) return;

  const cards = grid.querySelectorAll("[data-treatment-card]");
  const filterButtons = document.querySelectorAll("[data-filter-category]");
  const searchInput = document.getElementById("treatmentSearch");
  const countEl = document.getElementById("treatmentCount");
  const emptyState = document.getElementById("treatmentsEmpty");
  const resetBtn = document.getElementById("resetTreatmentFilters");

  let activeCategory = "All";
  let searchTerm = "";

  function updateCatalog() {
    let visibleCount = 0;

    for (const card of cards) {
      const category = card.getAttribute("data-category") || "";
      const title = (card.getAttribute("data-title") || "").toLowerCase();
      const cardText = card.textContent.toLowerCase();

      const matchesCategory = activeCategory === "All" || category === activeCategory;
      const matchesSearch =
        searchTerm === "" || title.includes(searchTerm) || cardText.includes(searchTerm);

      if (matchesCategory && matchesSearch) {
        card.classList.remove("d-none");
        visibleCount++;
      } else {
        card.classList.add("d-none");
      }
    }

    if (countEl) {
      countEl.textContent = "Showing " + visibleCount + " of " + cards.length + " treatments";
    }
    if (emptyState) {
      emptyState.classList.toggle("d-none", visibleCount > 0);
    }
  }

  for (const btn of filterButtons) {
    btn.addEventListener("click", function () {
      activeCategory = btn.getAttribute("data-filter-category") || "All";
      for (const b of filterButtons) {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      }
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      updateCatalog();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchTerm = searchInput.value.trim().toLowerCase();
      updateCatalog();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      activeCategory = "All";
      searchTerm = "";
      if (searchInput) searchInput.value = "";
      for (const b of filterButtons) {
        const isAll = b.getAttribute("data-filter-category") === "All";
        b.classList.toggle("active", isAll);
        b.setAttribute("aria-selected", isAll ? "true" : "false");
      }
      updateCatalog();
    });
  }

  const toggleButtons = document.querySelectorAll("[data-toggle-details]");
  for (const btn of toggleButtons) {
    btn.addEventListener("click", function () {
      const targetId = btn.getAttribute("data-toggle-details");
      const extraBox = document.getElementById(targetId);
      if (!extraBox) return;

      const isOpen = extraBox.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      btn.innerHTML = isOpen
        ? 'Show Less <i class="bi bi-chevron-up ms-1" aria-hidden="true"></i>'
        : 'Read More <i class="bi bi-chevron-down ms-1" aria-hidden="true"></i>';
    });
  }

  if (window.location.hash) {
    const linkedCard = document.querySelector(window.location.hash);
    if (linkedCard && linkedCard.hasAttribute("data-treatment-card")) {
      const toggleBtn = linkedCard.querySelector("[data-toggle-details]");
      if (toggleBtn) toggleBtn.click();

      const article = linkedCard.querySelector(".clinic-card");
      if (article) {
        article.classList.add("is-highlighted");
        setTimeout(function () {
          article.classList.remove("is-highlighted");
        }, 2600);
      }
    }
  }
}

// 8. FAQs Page: Live search and Expand All / Collapse All
function setupFaqPage() {
  const accordion = document.getElementById("faqAccordion");
  if (!accordion) return;

  const items = accordion.querySelectorAll(".accordion-item");
  const searchInput = document.getElementById("faqSearch");
  const toggleAllBtn = document.getElementById("faqToggleAll");
  const emptyState = document.getElementById("faqEmpty");
  const resetBtn = document.getElementById("resetFaqSearch");

  let allExpanded = false;

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const query = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;

      for (const item of items) {
        const text = item.textContent.toLowerCase();
        if (query === "" || text.includes(query)) {
          item.classList.remove("d-none");
          visibleCount++;
        } else {
          item.classList.add("d-none");
        }
      }

      if (emptyState) {
        emptyState.classList.toggle("d-none", visibleCount > 0);
      }
    });
  }

  if (resetBtn && searchInput) {
    resetBtn.addEventListener("click", function () {
      searchInput.value = "";
      for (const item of items) {
        item.classList.remove("d-none");
      }
      if (emptyState) emptyState.classList.add("d-none");
    });
  }

  if (toggleAllBtn && window.bootstrap) {
    toggleAllBtn.addEventListener("click", function () {
      allExpanded = !allExpanded;
      for (const item of items) {
        if (item.classList.contains("d-none")) continue;
        const collapseEl = item.querySelector(".accordion-collapse");
        if (!collapseEl) continue;

        const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(collapseEl, {
          toggle: false,
        });
        if (allExpanded) {
          bsCollapse.show();
        } else {
          bsCollapse.hide();
        }
      }
      toggleAllBtn.textContent = allExpanded ? "Collapse All" : "Expand All";
    });
  }
}

// 9. Contact Page: Client-side validation + Express POST /contact
function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const phoneInput = document.getElementById("contactPhone");
  const messageInput = document.getElementById("contactMessage");
  const successPanel = document.getElementById("contactSuccess");
  const sendAnotherBtn = document.getElementById("contactSendAnother");

  for (const field of [nameInput, emailInput, phoneInput]) {
    field.addEventListener("input", function () {
      field.classList.remove("is-invalid");
    });
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    let isValid = true;

    if (!nameInput.value.trim()) {
      nameInput.classList.add("is-invalid");
      isValid = false;
    }

    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal || !emailPattern.test(emailVal)) {
      emailInput.classList.add("is-invalid");
      isValid = false;
    }

    const cleanPhone = phoneInput.value.replace(/[\s\-()]/g, "");
    if (!/^\+?\d{8,15}$/.test(cleanPhone)) {
      phoneInput.classList.add("is-invalid");
      isValid = false;
    }

    if (!isValid) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const res = await fetch("/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nameInput.value.trim(),
          email: emailVal,
          phone: phoneInput.value.trim(),
          message: messageInput ? messageInput.value.trim() : "",
        }),
      });

      if (!res.ok) {
        throw new Error("Unable to send message");
      }

      const confirmName = document.getElementById("contactConfirmName");
      const confirmEmail = document.getElementById("contactConfirmEmail");
      if (confirmName) confirmName.textContent = nameInput.value.trim();
      if (confirmEmail) confirmEmail.textContent = emailVal;

      form.classList.add("d-none");
      if (successPanel) successPanel.classList.remove("d-none");
    } catch (err) {
      emailInput.classList.add("is-invalid");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener("click", function () {
      form.reset();
      if (messageInput) messageInput.value = "";
      for (const field of [nameInput, emailInput, phoneInput]) {
        field.classList.remove("is-invalid");
      }
      if (successPanel) successPanel.classList.add("d-none");
      form.classList.remove("d-none");
    });
  }
}


