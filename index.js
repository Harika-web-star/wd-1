// Change navbar background and show back-to-top on scroll
    window.onscroll = function () {
      const navbar = document.getElementById("navbar");
      const backToTop = document.getElementById("back-to-top");
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
        backToTop.classList.add("show");
      } else {
        navbar.classList.remove("scrolled");
        backToTop.classList.remove("show");
      }
    };

    // Smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          window.scrollTo({
            top: target.offsetTop - 50,
            behavior: "smooth"
          });
        }
      });
    });

    // Back to top
    document.getElementById("back-to-top").addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
