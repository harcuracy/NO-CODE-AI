// ========================================
// MOBILE MENU
// ========================================

const hamburger =
document.getElementById("hamburger");

const mobileMenu =
document.getElementById("mobile-menu");

hamburger.addEventListener("click", () => {

  hamburger.classList.toggle("open");

  mobileMenu.classList.toggle("open");

});


// CLOSE MENU WHEN LINK CLICKED

document.querySelectorAll(".mob-link")
.forEach(link => {

  link.addEventListener("click", () => {

    hamburger.classList.remove("open");

    mobileMenu.classList.remove("open");

  });

});


// ========================================
// WHATSAPP FORM
// ========================================

function sendWhatsApp() {

  const name =
    document.getElementById("f-name").value || "Customer";

  const phone =
    document.getElementById("f-phone").value || "No phone";

  const event =
    document.getElementById("f-event").value || "Not specified";

  const guests =
    document.getElementById("f-guests").value || "Not specified";

  const message =
`Hello Tommy 👋

My Name: ${name}

Phone: ${phone}

Event Type: ${event}

Guest Count: ${guests}

I would like to book your catering service.
`;

  window.open(
    "https://wa.me/2348105238475?text=" +
    encodeURIComponent(message),
    "_blank"
  );

}


// ========================================
// REVEAL ANIMATION
// ========================================

const reveals =
document.querySelectorAll(".reveal");

function revealElements() {

  const triggerBottom =
    window.innerHeight - 100;

  reveals.forEach(item => {

    const top =
      item.getBoundingClientRect().top;

    if(top < triggerBottom) {

      item.classList.add("visible");

    }

  });

}

window.addEventListener(
  "scroll",
  revealElements
);

revealElements();


// ========================================
// BACK TO TOP BUTTON
// ========================================

const backToTop =
document.getElementById("back-to-top");

window.addEventListener("scroll", () => {

  if(window.scrollY > 500) {

    backToTop.classList.add("show");

  } else {

    backToTop.classList.remove("show");

  }

});

backToTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// ========================================
// COUNTER ANIMATION
// ========================================

const counters =
document.querySelectorAll(".stat-num");

let counterStarted = false;

function runCounters() {

  if(counterStarted) return;

  const section =
    document.querySelector(".about");

  const sectionTop =
    section.getBoundingClientRect().top;

  if(sectionTop < window.innerHeight - 100) {

    counterStarted = true;

    counters.forEach(counter => {

      const target =
        +counter.getAttribute("data-target");

      if(!target) return;

      let current = 0;

      const increment =
        target / 100;

      const updateCounter = () => {

        current += increment;

        if(current < target) {

          counter.innerText =
            Math.floor(current);

          requestAnimationFrame(updateCounter);

        } else {

          counter.innerText =
            target + "+";

        }

      };

      updateCounter();

    });

  }

}

window.addEventListener(
  "scroll",
  runCounters
);

runCounters();


// ========================================
// NAVBAR SCROLL EFFECT
// ========================================

const navbar =
document.getElementById("navbar");

window.addEventListener("scroll", () => {

  if(window.scrollY > 40) {

    navbar.classList.add("scrolled");

  } else {

    navbar.classList.remove("scrolled");

  }

});