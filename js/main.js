(function ($) {
  "use strict";

  // Spinner
  var spinner = function () {
    setTimeout(function () {
      if ($("#spinner").length > 0) {
        $("#spinner").removeClass("show");
      }
    }, 1);
  };
  spinner(0);

  // Initiate the wowjs
  new WOW().init();

  // Back to top button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $(".back-to-top").fadeIn("slow");
    } else {
      $(".back-to-top").fadeOut("slow");
    }
  });
  $(".back-to-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 1500, "easeInOutExpo");
    return false;
  });

  // Blog carousel
  $(".blog-carousel").owlCarousel({
    autoplay: true,
    smartSpeed: 1000,
    center: false,
    dots: false,
    loop: true,
    margin: 50,
    nav: true,
    navText: [
      '<i class="bi bi-arrow-left"></i>',
      '<i class="bi bi-arrow-right"></i>',
    ],
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      768: {
        items: 2,
      },
      992: {
        items: 2,
      },
      1200: {
        items: 3,
      },
    },
  });

  // Testimonial carousel
  $(".testimonial-carousel").owlCarousel({
    autoplay: true,
    smartSpeed: 1500,
    center: true,
    dots: true,
    loop: true,
    margin: 50,
    nav: true,
    navText: [
      '<i class="bi bi-arrow-left"></i>',
      '<i class="bi bi-arrow-right"></i>',
    ],
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      576: {
        items: 1,
      },
      768: {
        items: 2,
      },
      992: {
        items: 2,
      },
      1200: {
        items: 3,
      },
    },
  });
})(jQuery);

// const toggleBtn = document.querySelector(".chatbot-toggle");
// const chatBox = document.querySelector(".chatbot-box");
// const closeBtn = document.querySelector(".close-btn");
// const sendBtn = document.getElementById("chatbotSend");
// const inputField = document.getElementById("chatbotInput");
// const chatMessages = document.getElementById("chatbotMessages");

let step = 0;
let userName = "";
let userEmail = "";

// Toggle chat visibility
// toggleBtn.addEventListener("click", () => {
//   chatBox.style.display = "flex";
//   toggleBtn.style.display = "none";
// });

// Close chat
// closeBtn.addEventListener("click", () => {
//   chatBox.style.display = "none";
//   toggleBtn.style.display = "inline-block";
// });

// Send message function
function sendMessage() {
  const msg = inputField.value.trim();
  if (!msg) return;
  addMessage(msg, "user");
  inputField.value = "";

  setTimeout(() => handleBotResponse(msg), 800);
}

// Add message to chat window
function addMessage(text, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender);
  msgDiv.textContent = text;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Bot response logic
function handleBotResponse(input) {
  let response = "";

  if (step === 0) {
    userName = input;
    response = `Nice to meet you, ${userName}! 😊 Could you please share your email so we can continue the chat later?`;
    step++;
  } else if (step === 1) {
    userEmail = input;
    response = `Thanks ${userName}! We'll keep in touch via ${userEmail}. How can I help you today?`;
    step++;
  } else {
    const replies = [
      "Got it 👍 — tell me more.",
      "I see! Can you elaborate a bit?",
      "That’s interesting! 😊",
      "Thanks for sharing — how can I assist further?",
      "Hmm, let me think about that…",
    ];
    response = replies[Math.floor(Math.random() * replies.length)];
  }

  addMessage(response, "bot");
}

// Send message on button click or Enter
sendBtn.addEventListener("click", sendMessage);
inputField.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

let heroVideo;

function onYouTubeIframeAPIReady() {
  heroVideo = new YT.Player("heroVideo");
}

// Load YouTube API
var tag = document.createElement("script");
tag.src = "https://youtu.be/Gj2ahek2Gs0?si=v4kCFJwwA11DT389";
document.body.appendChild(tag);

// Auto-play when video enters view
document.addEventListener("scroll", function () {
  const video = document.getElementById("heroVideo");
  const rect = video.getBoundingClientRect();

  const fullyVisible = rect.top >= 0 && rect.bottom <= window.innerHeight;

  if (fullyVisible && heroVideo && heroVideo.playVideo) {
    heroVideo.playVideo();
  }
});

//   check
document.addEventListener("contextmenu", function (event) {
  event.preventDefault();
  const popup = document.getElementById("customPopup");
  popup.style.display = "block";
  // Hide after 3 seconds
  setTimeout(() => {
    popup.style.display = "none";
  }, 3000);
});

const btn = document.getElementById("mobileMenuBtn");
const menu = document.getElementById("mobileMenu");

btn.addEventListener("click", () => {
  if (menu.style.display === "flex") {
    menu.style.display = "none";
    btn.innerHTML = '<i class="fa fa-bars"></i>'; // back to hamburger
  } else {
    menu.style.display = "flex";
    btn.innerHTML = '<i class="fa fa-times"></i>'; // close icon
  }
});

const userBtn = document.querySelector(".user-trigger");
const overlay = document.getElementById("userFormOverlay");
const closeBtn = document.querySelector(".close-user-form");
const tabs = document.querySelectorAll(".tab-btn");
const forms = document.querySelectorAll(".form-section");

// OPEN
userBtn.addEventListener("click", (e) => {
  e.preventDefault();
  overlay.style.display = "flex";
});

// CLOSE
closeBtn.addEventListener("click", () => {
  overlay.style.display = "none";
});

// TAB SWITCHING
tabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".tab-btn.active").classList.remove("active");
    btn.classList.add("active");

    document.querySelector(".form-section.active").classList.remove("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

function openShareModal() {
  const pageURL = window.location.href;
  document.getElementById("shareModal").style.display = "block";

  document.getElementById("fbShare").href =
    "https://www.facebook.com/sharer/sharer.php?u=" +
    encodeURIComponent(pageURL);
  document.getElementById("waShare").href =
    "https://api.whatsapp.com/send?text=" +
    encodeURIComponent("Check this out: " + pageURL);
  document.getElementById("twShare").href =
    "https://twitter.com/intent/tweet?url=" + encodeURIComponent(pageURL);
  document.getElementById("lnShare").href =
    "https://www.linkedin.com/shareArticle?mini=true&url=" +
    encodeURIComponent(pageURL);
}

function closeShareModal() {
  document.getElementById("shareModal").style.display = "none";
}

// Copy page link function
function copyPageLink() {
  const pageURL = window.location.href;
  navigator.clipboard.writeText(pageURL);
  alert("Link copied!");
}

// Close modal when clicking outside content
window.onclick = function (event) {
  const modal = document.getElementById("shareModal");
  if (event.target == modal) {
    closeShareModal();
  }
};

function togglePassword() {
  const password = document.getElementById("loginPassword");
  const icon = document.getElementById("eyeIcon");

  if (password.type === "password") {
    password.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    password.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}

function toggleSignupPassword() {
  const password = document.getElementById("signupPassword");
  const icon = document.getElementById("signupEyeIcon");

  if (password.type === "password") {
    password.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    password.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}

function toggleConfirmPassword() {
  const password = document.getElementById("confirmPassword");
  const icon = document.getElementById("confirmEyeIcon");

  if (password.type === "password") {
    password.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    password.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}

document
  .getElementById("supplierInterestForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    window.location.href = "signup.html"; // or your register page
  });
document.querySelectorAll(".cat-item > a").forEach(item => {
  item.addEventListener("click", function (e) {
    if (window.innerWidth < 992) {
      e.preventDefault();

      const parent = this.parentElement;

      // Close others
      document.querySelectorAll(".cat-item").forEach(i => {
        if (i !== parent) i.classList.remove("active");
      });

      parent.classList.toggle("active");
    }
  });
});