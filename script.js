// WAIT until page loads
document.addEventListener("DOMContentLoaded", () => {

  // ===== SLIDER =====
  const slider = document.getElementById("slider");

  document.querySelector(".left-btn")?.addEventListener("click", () => {
    slider.scrollBy({ left: -300, behavior: "smooth" });
  });

  document.querySelector(".right-btn")?.addEventListener("click", () => {
    slider.scrollBy({ left: 300, behavior: "smooth" });
  });

  // ===== ALL BUTTON ACTIONS =====
  document.querySelectorAll(".primary").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Quote request submitted!");
    });
  });

  document.querySelectorAll(".secondary").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Opening Technical Specs...");
    });
  });

  document.querySelectorAll(".quote-btn button").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Quote Requested!");
    });
  });

  document.querySelectorAll(".download-btn button").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("⬇ Download started!");
    });
  });

  document.querySelectorAll(".cta-box button").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Connecting to expert...");
    });
  });

  document.querySelectorAll(".portfolio-card button").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Loading product details...");
    });
  });

  document.querySelectorAll(".email-input button").forEach(btn => {
    btn.addEventListener("click", () => {
      alert(" Catalogue request sent!");
    });
  });

  // ===== FAQ TOGGLE =====
  document.querySelectorAll(".faq-question").forEach(q => {
    q.addEventListener("click", () => {
      q.parentElement.classList.toggle("active");
    });
  });

});