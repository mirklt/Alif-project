// Generate random stars
function createStars() {
  const starsContainer = document.getElementById("stars");
  const starCount = 100;

  // STARS
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.opacity = Math.random();
    starsContainer.appendChild(star);
  }

  setInterval(() => {
    const shootingStar = document.createElement("div");
    shootingStar.className = "shooting-star";
    shootingStar.style.left = Math.random() * 100 + "%";
    shootingStar.style.top = Math.random() * 50 + "%";
    starsContainer.appendChild(shootingStar);

    setTimeout(() => shootingStar.remove(), 2000);
  }, 4000);
}

createStars();

// SWITCHHH
function switchTab(tab) {
  const tabs = document.querySelectorAll(".auth-tab");
  const forms = document.querySelectorAll(".auth-form");

  tabs.forEach((t) => t.classList.remove("active"));
  forms.forEach((f) => f.classList.remove("active"));

  if (tab === "signin") {
    tabs[0].classList.add("active");
    document.getElementById("signin-form").classList.add("active");
  } else {
    tabs[1].classList.add("active");
    document.getElementById("signup-form").classList.add("active");
  }
}

function checkStrength(input) {
  const strengthBar = document.getElementById("strength-bar");
  const bar = strengthBar.querySelector(".strength-bar");
  const value = input.value;

  if (value.length > 0) {
    strengthBar.classList.add("show");

    let strength = 0;
    if (value.length > 5) strength++;
    if (value.length > 8) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^A-Za-z0-9]/.test(value)) strength++;

    bar.className = "strength-bar";
    if (strength < 2) {
      bar.classList.add("strength-weak");
    } else if (strength < 4) {
      bar.classList.add("strength-medium");
    } else {
      bar.classList.add("strength-strong");
    }
  } else {
    strengthBar.classList.remove("show");
  }
}

function handleAuth(event, type) {
  event.preventDefault();

  const btn = event.target.querySelector(".btn-primary");
  const originalText = btn.textContent;
  btn.textContent = type === "signin" ? "Launching..." : "Creating account...";
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = type === "signin" ? "Success! 🚀" : "Welcome aboard! 🌟";
    btn.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  }, 1500);
}

function socialAuth(provider) {
  alert(`Connecting to ${provider}...`);
}
