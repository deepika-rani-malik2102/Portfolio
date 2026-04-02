document.addEventListener("DOMContentLoaded", () => {

  /* ================= SCROLL PROGRESS BAR ================= */
  window.addEventListener("scroll", () => {
    const scrollBar = document.querySelector(".scroll-bar");
    if (!scrollBar) return;

    let scrollTop = document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (scrollTop / height) * 100;

    scrollBar.style.width = scrolled + "%";
  });


  /* ================= HERO TYPING ================= */
window.onload = function () {

  const roles = [
    "Data Analyst",
    "Junior Data Analyst",
    "Power BI Developer",
    "Business Analyst",
    "SQL Analyst",
    "Data Analyst Intern"
  ];

  const typing = document.querySelector(".typing");

  let i = 0;
  let j = 0;
  let isDeleting = false;

  function typeEffect() {

    let current = roles[i];

    if (isDeleting) {
      typing.textContent = current.substring(0, j--);
    } else {
      typing.textContent = current.substring(0, j++);
    }

    // When word complete
    if (!isDeleting && j === current.length + 1) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }

    // When deleted → next word
    if (isDeleting && j === 0) {
      isDeleting = false;
      i = (i + 1) % roles.length;
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
  }

  typeEffect();
};


  /* ================= ABOUT SECTION ================= */
  // ABOUT SECTION ANIMATION
const aboutSection = document.querySelector(".about-wrapper");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

observer.observe(aboutSection);

const glass = document.querySelector(".about-glass");

glass.addEventListener("mousemove", (e) => {
  const rect = glass.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const rotateX = (y / rect.height - 0.5) * 10;
  const rotateY = (x / rect.width - 0.5) * -10;

  glass.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

glass.addEventListener("mouseleave", () => {
  glass.style.transform = "rotateX(0) rotateY(0)";
});


  /* ================= SKILLS / SERVICES ================= */
  const items = document.querySelectorAll('.services .timeline-item');

  function revealOnScroll() {
    const trigger = window.innerHeight / 1.15;

    items.forEach((item, index) => {
      const top = item.getBoundingClientRect().top;

      if (top < trigger) {
        setTimeout(() => {
          item.classList.add("show");
        }, index * 300); // reduced delay (better UX)
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();


  /* ================= PROJECT FILTER ================= */
  const filterButtons = document.querySelectorAll(".project-filters button");
  const projects = document.querySelectorAll(".project-card");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      projects.forEach(project => {
        const category = project.dataset.category;

        if (filter === "all" || category === filter) {
          project.style.display = "block";
        } else {
          project.style.display = "none";
        }
      });

    });
  });


  /* ================= CERTIFICATE SLIDER ================= */
  const track = document.querySelector(".cert-track");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  if (track && nextBtn && prevBtn) {

    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: 320, behavior: "smooth" });
    });

    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: -320, behavior: "smooth" });
    });

    // Drag
    let isDown = false;
    let startX;
    let scrollLeft;

    track.addEventListener("mousedown", (e) => {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
      track.classList.add("grabbing");
    });

    track.addEventListener("mouseleave", () => {
      isDown = false;
      track.classList.remove("grabbing");
    });

    track.addEventListener("mouseup", () => {
      isDown = false;
      track.classList.remove("grabbing");
    });

    track.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();

      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 2;
      track.scrollLeft = scrollLeft - walk;
    });

    // Mobile swipe
    let touchStartX = 0;

    track.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
    });

    track.addEventListener("touchmove", (e) => {
      const touchEndX = e.touches[0].clientX;
      track.scrollLeft += (touchStartX - touchEndX);
    });
  }


  /* ================= CERTIFICATION TYPING ================= */
  const typingLine = document.querySelector(".typing-line");

if (typingLine) {
  const text = "Completed multiple internships in Python Full Stack Development and Data Analytics, gaining hands-on experience in real-world projects, dashboard creation, and web application development.";

  let index = 0;

  function typeEffect() {
    if (index < text.length) {
      typingLine.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeEffect, 30);
    }
  }

  typeEffect();
}


  /* ================= MODAL ================= */
  const certImages = document.querySelectorAll(".cert-track img");
  const modal = document.getElementById("certModal");
  const modalImg = document.getElementById("modalImg");
  const closeModal = document.querySelector(".close-modal");

  if (modal && modalImg && closeModal) {

    certImages.forEach(img => {
      img.addEventListener("click", () => {
        modal.style.display = "block";
        modalImg.src = img.src;
      });
    });

    closeModal.addEventListener("click", () => {
      modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        modal.style.display = "none";
      }
    });
  }

});