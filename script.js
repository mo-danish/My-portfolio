// ===== Navbar Active Link on Scroll =====
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".navbar a");

window.onscroll = () => {
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        document
          .querySelector(".navbar a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });

  // ===== Sticky Header =====
  let header = document.querySelector(".header");
  header.classList.toggle("sticky", window.scrollY > 100);
};

// ===== Mobile Menu Toggle =====
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

if (menuIcon) {
  menuIcon.onclick = () => {
    navbar.classList.toggle("active");
    menuIcon.classList.toggle("bx-x");
  };

  // Close menu when clicking a link
  navLinks.forEach(link =>
    link.addEventListener("click", () => {
      navbar.classList.remove("active");
      menuIcon.classList.remove("bx-x");
    })
  );
}
