document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".main-nav");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  const items = document.querySelectorAll(".reveal, .reveal-stagger");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });
    items.forEach(el => observer.observe(el));
  } else {
    items.forEach(el => el.classList.add("is-visible"));
  }

  const galleryLinks = Array.from(document.querySelectorAll(".photo-grid .gallery-link"));
  if (galleryLinks.length) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.innerHTML = `
      <button class="lightbox-close" type="button" aria-label="Закрыть">×</button>
      <button class="lightbox-nav lightbox-prev" type="button" aria-label="Предыдущее фото">‹</button>
      <img class="lightbox-image" alt="Просмотр фото">
      <button class="lightbox-nav lightbox-next" type="button" aria-label="Следующее фото">›</button>
      <div class="lightbox-counter"></div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");
    const counter = lightbox.querySelector(".lightbox-counter");
    let currentIndex = 0;

    const updateImage = () => {
      const link = galleryLinks[currentIndex];
      const img = link.querySelector("img");
      lightboxImage.src = link.getAttribute("href");
      lightboxImage.alt = img ? (img.getAttribute("alt") || "Фото") : "Фото";
      counter.textContent = `${currentIndex + 1} / ${galleryLinks.length}`;
    };

    const openLightbox = (index) => {
      currentIndex = index;
      updateImage();
      lightbox.classList.add("open");
      document.body.classList.add("lightbox-open");
    };

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      document.body.classList.remove("lightbox-open");
      lightboxImage.removeAttribute("src");
    };

    const showPrev = () => {
      currentIndex = (currentIndex - 1 + galleryLinks.length) % galleryLinks.length;
      updateImage();
    };

    const showNext = () => {
      currentIndex = (currentIndex + 1) % galleryLinks.length;
      updateImage();
    };

    galleryLinks.forEach((link, index) => {
      const img = link.querySelector("img");
      if (img) {
        img.setAttribute("tabindex", "0");
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", "Открыть фото");
      }
      link.addEventListener("click", (e) => {
        e.preventDefault();
        openLightbox(index);
      });
      link.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(index);
        }
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", showPrev);
    nextBtn.addEventListener("click", showNext);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    let startX = 0;
    lightbox.addEventListener("touchstart", (e) => {
      startX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) showPrev(); else showNext();
      }
    }, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    });
  }
});
