// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Active navigation link on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Hamburger menu toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

  // Close menu when clicking a link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      hamburger.classList.remove("active");
    });
  });
}

// Login Modal
function openLoginModal() {
  document.getElementById("loginModal").style.display = "block";
}

function closeLoginModal() {
  document.getElementById("loginModal").style.display = "none";
}

// Signup Modal
function openSignupModal() {
  document.getElementById("signupModal").style.display = "block";
}

function closeSignupModal() {
  document.getElementById("signupModal").style.display = "none";
}

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  const loginModal = document.getElementById("loginModal");
  const signupModal = document.getElementById("signupModal");

  if (e.target === loginModal) {
    closeLoginModal();
  }
  if (e.target === signupModal) {
    closeSignupModal();
  }
});

// Login form submission
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  // Simulate login (in real application, this would call an API)
  if (email && password) {
    alert("Login successful! Welcome back.");
    closeLoginModal();
    this.reset();
  }
});

// Signup form submission
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById(
    "signupConfirmPassword"
  ).value;

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  // Simulate signup (in real application, this would call an API)
  alert("Account created successfully! Please login.");
  closeSignupModal();
  this.reset();
  openLoginModal();
});

// Appointment form submission
document
  .getElementById("appointmentForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = {
      name: document.getElementById("patientName").value,
      email: document.getElementById("patientEmail").value,
      phone: document.getElementById("patientPhone").value,
      age: document.getElementById("patientAge").value,
      date: document.getElementById("appointmentDate").value,
      time: document.getElementById("appointmentTime").value,
      doctor: document.getElementById("doctorSelect").value,
      type: document.getElementById("appointmentType").value,
      symptoms: document.getElementById("symptoms").value,
    };

    // Simulate appointment booking (in real application, this would call an API)
    console.log("Appointment Data:", formData);
    alert(
      `Appointment booked successfully!\n\nDoctor: ${formData.doctor}\nDate: ${formData.date}\nTime: ${formData.time}\n\nYou will receive a confirmation email shortly.`
    );
    this.reset();
  });

// Contact form submission
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const data = Object.fromEntries(formData);

  // Simulate contact form submission (in real application, this would call an API)
  console.log("Contact Form Data:", data);
  alert("Thank you for your message! We will get back to you soon.");
  this.reset();
});

// Book doctor function
function bookDoctor(doctorName) {
  scrollToSection("appointment");
  setTimeout(() => {
    const doctorSelect = document.getElementById("doctorSelect");
    const options = doctorSelect.options;

    for (let i = 0; i < options.length; i++) {
      if (options[i].text.includes(doctorName)) {
        doctorSelect.selectedIndex = i;
        break;
      }
    }

    // Highlight the doctor select field
    doctorSelect.focus();
    doctorSelect.style.borderColor = "var(--primary-color)";
    setTimeout(() => {
      doctorSelect.style.borderColor = "";
    }, 2000);
  }, 500);
}

// Scroll to section function
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// Set minimum date for appointment to today
const appointmentDateInput = document.getElementById("appointmentDate");
if (appointmentDateInput) {
  const today = new Date().toISOString().split("T")[0];
  appointmentDateInput.setAttribute("min", today);
}

// Form validation feedback
const inputs = document.querySelectorAll("input, select, textarea");
inputs.forEach((input) => {
  input.addEventListener("invalid", function (e) {
    e.preventDefault();
    this.classList.add("invalid");
  });

  input.addEventListener("input", function () {
    this.classList.remove("invalid");
  });
});

// Scroll to top button (optional enhancement)
const scrollToTopBtn = document.createElement("button");
scrollToTopBtn.innerHTML = "↑";
scrollToTopBtn.className = "scroll-to-top";
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    color: white;
    border: none;
    font-size: 1.5em;
    cursor: pointer;
    display: none;
    z-index: 999;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    transition: all 0.3s;
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.style.display = "block";
  } else {
    scrollToTopBtn.style.display = "none";
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

scrollToTopBtn.addEventListener("mouseover", function () {
  this.style.transform = "translateY(-5px)";
  this.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.3)";
});

scrollToTopBtn.addEventListener("mouseout", function () {
  this.style.transform = "translateY(0)";
  this.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.2)";
});

// Animate elements on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe service cards, doctor cards, etc.
document
  .querySelectorAll(".service-card, .doctor-card, .contact-card")
  .forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
  });

// Counter animation for stats
function animateCounter(element, target, duration) {
  let start = 0;
  const increment = target / (duration / 16);

  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start);
    }
  }, 16);
}

// Animate stat numbers when they come into view
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumber = entry.target.querySelector(".stat-number");
        const targetText = statNumber.textContent;
        const targetNumber = parseInt(targetText.replace(/\D/g, ""));

        if (!isNaN(targetNumber)) {
          animateCounter(statNumber, targetNumber, 2000);
        }

        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll(".stat-card").forEach((card) => {
  statsObserver.observe(card);
});

// Print functionality for appointment confirmation
function printAppointmentConfirmation(data) {
  const printWindow = window.open("", "", "height=600,width=800");
  printWindow.document.write(
    "<html><head><title>Appointment Confirmation</title>"
  );
  printWindow.document.write(
    "<style>body{font-family:Arial,sans-serif;padding:20px;}</style>"
  );
  printWindow.document.write("</head><body>");
  printWindow.document.write("<h1>Appointment Confirmation</h1>");
  printWindow.document.write(`<p><strong>Patient:</strong> ${data.name}</p>`);
  printWindow.document.write(`<p><strong>Doctor:</strong> ${data.doctor}</p>`);
  printWindow.document.write(`<p><strong>Date:</strong> ${data.date}</p>`);
  printWindow.document.write(`<p><strong>Time:</strong> ${data.time}</p>`);
  printWindow.document.write("</body></html>");
  printWindow.document.close();
  printWindow.print();
}

// Initialize everything when DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  console.log("ClinicCare Management System initialized");

  // Add any initialization code here
  // For example: load saved user preferences, check authentication status, etc.
});

// Export functions for testing (if needed)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    openLoginModal,
    closeLoginModal,
    openSignupModal,
    closeSignupModal,
    bookDoctor,
    scrollToSection,
  };
}
